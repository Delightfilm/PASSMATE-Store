begin;
-- Only offline aggregate counts. No storage of user IDs, NAS keys or question data.
create table private.admin_operations_snapshots(
  source text primary key check(source in ('explanations','search')),
  measured_at timestamptz not null, payload jsonb not null check(jsonb_typeof(payload)='object')
);
alter table private.admin_operations_snapshots enable row level security;
revoke all on private.admin_operations_snapshots from public, anon, authenticated, service_role;

create function public.admin_operations_report(p_admin_user_id uuid, p_days integer, p_summary boolean)
returns jsonb language plpgsql stable security definer
set search_path='' set statement_timeout='5s'
as $$
declare
  today date := (current_timestamp at time zone 'Asia/Seoul')::date;
  first_day date := date_trunc('month',today)::date;
  report_start date;
  since_at timestamptz;
  result jsonb;
  popular jsonb;
begin
  if not exists(select 1 from public.profiles where id=p_admin_user_id and role='admin')
     or not private.is_designated_admin_user(p_admin_user_id) then
    raise exception 'admin_required' using errcode='42501';
  end if;
  if p_days is null or p_days not in (7,30) or p_summary is null then
    raise exception 'invalid_period';
  end if;
  report_start := today - (p_days - 1);
  since_at := report_start::timestamp at time zone 'Asia/Seoul';

  with days as (
    select bucket_date,
      sum(page_views) filter(where dimension='total' and dimension_key='all') as pv,
      sum(page_views) filter(where dimension='page') as pages,
      sum(page_views) filter(where dimension='source') as sources
    from public.traffic_aggregate_daily where bucket_date between first_day and today
    group by bucket_date
  ), totals as (
    select sum(pv) as pv, sum(pv) filter(where bucket_date<today) as closed,
      count(pv) filter(where bucket_date<today) as complete_days,
      bool_and(pv is not null and pv is not distinct from pages and pv is not distinct from sources) as consistent
    from days
  )
  select jsonb_build_object('today',today,'start',report_start,'at',current_timestamp,
    'month',case when t.consistent and s.enabled then jsonb_build_object(
      'views',t.pv,'closed',t.closed,'complete',t.complete_days=today-first_day
      and (s.started_at at time zone 'Asia/Seoul')::date<=first_day) end)
  into result from totals t left join public.traffic_aggregate_state s on s.singleton;
  if p_summary then return result; end if;

  select coalesce(jsonb_agg(item order by n),'[]'::jsonb) into popular
  from jsonb_array_elements(public.admin_exam_usage(report_start,today,'qualification')->'rows')
    with ordinality as r(item,n) where n<=5;

  return result || jsonb_build_object(
    'newMembers',(select count(*) from auth.users where deleted_at is null and not coalesce(is_anonymous,false)
      and created_at between since_at and current_timestamp),
    'solvers',(select count(distinct a.user_id) from public.question_bank_attempts a
      join auth.users u on u.id=a.user_id and u.deleted_at is null and not coalesce(u.is_anonymous,false)
      where a.started_at between since_at and current_timestamp and jsonb_typeof(a.answers)='object' and a.answers<>'{}'::jsonb),
    'issues',(select count(*) from public.question_bank_issue_reports where created_at between since_at and current_timestamp),
    'pending',(select count(*) from public.question_bank_issue_reports where status='open'),
    'reviews',(select count(*) from public.question_bank_review_events where created_at between since_at and current_timestamp),
    'reviewRows',(select coalesce(sum(row_count),0) from public.question_bank_import_batches where status='needs_review'),
    'popular',popular,
    'snapshots',(select jsonb_object_agg(source,payload || jsonb_build_object('at',measured_at))
      from private.admin_operations_snapshots)
  );
end;
$$;
revoke all on function public.admin_operations_report(uuid,integer,boolean) from public,anon,authenticated;
grant execute on function public.admin_operations_report(uuid,integer,boolean) to service_role;
commit;
