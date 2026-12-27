-- Same invoker rights, retention, marginal counters and redaction. Extend only approved buckets.
create or replace function public.ingest_traffic_aggregates(p_digest text,p_packet jsonb) returns boolean language plpgsql security invoker set search_path = public, pg_temp as $$
declare
 d date := (now() at time zone 'Asia/Seoul')::date;
 row_data jsonb; dim text; rows_data jsonb; m jsonb; field text; n numeric;
 views bigint; starts bigint; active bigint; inserted integer;
begin
 if not exists(select 1 from public.traffic_aggregate_state where singleton and enabled and started_at is not null) then return false;end if;
 if p_digest !~ '^[0-9a-f]{64}$' or octet_length(p_packet::text)>8192 or p_packet->>'version'<>'1' or
    jsonb_typeof(p_packet)<>'object' or (select count(*) from jsonb_object_keys(p_packet))<>5 then raise exception 'invalid packet';end if;
 if not(p_packet ?& array['version','nonce','totals','sources','pages']) or p_packet->>'nonce' !~ '^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$' then raise exception 'invalid packet';end if;
 for m in select p_packet->'totals' union all select value->'metrics' from jsonb_array_elements(p_packet->'sources') union all select value->'metrics' from jsonb_array_elements(p_packet->'pages') loop
  if jsonb_typeof(m)<>'object' or not(m ?& array['pageViews','visitStarts','activeMs']) or (select count(*) from jsonb_object_keys(m))<>3 then raise exception 'invalid metrics';end if;
  foreach field in array array['pageViews','visitStarts','activeMs'] loop
   if jsonb_typeof(m->field)<>'number' then raise exception 'invalid metric';end if;
   n=(m->>field)::numeric;
   if n<0 or n<>trunc(n) or n>(case when field='activeMs' then 60000 else 20 end) then raise exception 'metric limit';end if;
  end loop;
  if (m->>'visitStarts')::bigint>(m->>'pageViews')::bigint then raise exception 'starts exceed views';end if;
 end loop;
 views=(p_packet#>>'{totals,pageViews}')::bigint;starts=(p_packet#>>'{totals,visitStarts}')::bigint;active=(p_packet#>>'{totals,activeMs}')::bigint;
 if views+starts+active=0 then raise exception 'empty packet';end if;
 foreach dim in array array['source','page'] loop
  rows_data=p_packet->(case when dim='source' then 'sources' else 'pages' end);
  if jsonb_typeof(rows_data)<>'array' or jsonb_array_length(rows_data)<1 or jsonb_array_length(rows_data)>(case when dim='source' then 12 else 20 end) then raise exception 'invalid rows';end if;
  if (select count(distinct value->>'key') from jsonb_array_elements(rows_data))<>jsonb_array_length(rows_data) then raise exception 'duplicate key';end if;
  for row_data in select value from jsonb_array_elements(rows_data) loop
   if jsonb_typeof(row_data)<>'object' or not(row_data ?& array['key','metrics']) or (select count(*) from jsonb_object_keys(row_data))<>2 then raise exception 'invalid row';end if;
   if dim='source' and not(row_data->>'key'=any(array['naver','google','daum','bing','social','other','unknown','naver_blog','chatgpt','copilot','perplexity','gemini'])) then raise exception 'source key';end if;
   if dim='page' and not(row_data->>'key' in ('home','cbt','practical') or row_data->>'key' ~ '^[qegp]:[[:alnum:]가-힣(),·-]{1,200}$') then raise exception 'page key';end if;
  end loop;
  if (select sum((value#>>'{metrics,pageViews}')::bigint) from jsonb_array_elements(rows_data))<>views or
     (select sum((value#>>'{metrics,visitStarts}')::bigint) from jsonb_array_elements(rows_data))<>starts or
     (select sum((value#>>'{metrics,activeMs}')::bigint) from jsonb_array_elements(rows_data))<>active then raise exception 'marginal mismatch';end if;
 end loop;
 delete from public.traffic_aggregate_receipts where expires_at<=now();
 insert into public.traffic_aggregate_receipts values(p_digest,now()+interval '30 minutes') on conflict do nothing;
 get diagnostics inserted=row_count;
 if inserted=0 then return false;end if;
 insert into public.traffic_aggregate_daily values(d,'total','all',views,starts,active)
 on conflict(bucket_date,dimension,dimension_key) do update set page_views=traffic_aggregate_daily.page_views+excluded.page_views,visit_starts=traffic_aggregate_daily.visit_starts+excluded.visit_starts,active_ms=traffic_aggregate_daily.active_ms+excluded.active_ms;
 foreach dim in array array['source','page'] loop
  rows_data=p_packet->(case when dim='source' then 'sources' else 'pages' end);
  for row_data in select value from jsonb_array_elements(rows_data) loop
   insert into public.traffic_aggregate_daily values(d,dim,row_data->>'key',(row_data#>>'{metrics,pageViews}')::bigint,(row_data#>>'{metrics,visitStarts}')::bigint,(row_data#>>'{metrics,activeMs}')::bigint)
   on conflict(bucket_date,dimension,dimension_key) do update set page_views=traffic_aggregate_daily.page_views+excluded.page_views,visit_starts=traffic_aggregate_daily.visit_starts+excluded.visit_starts,active_ms=traffic_aggregate_daily.active_ms+excluded.active_ms;
  end loop;
 end loop;
 return true;
end $$;
