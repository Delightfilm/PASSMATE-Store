-- PASSMATE 핵심노트 3종(CORE·SHEET·CHECK) 구성품 발행과 NAS 직접 다운로드.
-- 한 주문 항목이 product_versions.artifact_codes 수만큼 issuance job을 만든다.
-- 기존 'bundle' 상품은 기본값(array['bundle'])으로 그대로 동작한다.

alter table public.product_versions
  add column if not exists master_key text,
  add column if not exists artifact_codes text[] not null
    default array['bundle']::text[];

alter table public.product_versions
  drop constraint if exists product_versions_artifact_codes_check;

alter table public.product_versions
  add constraint product_versions_artifact_codes_check
  check (
    cardinality(artifact_codes) between 1 and 4
    and artifact_codes <@ array['bundle', 'core', 'sheet', 'check']::text[]
    and (
      artifact_codes = array['bundle']::text[]
      or not ('bundle' = any(artifact_codes))
    )
  );

alter table public.product_versions
  drop constraint if exists product_versions_master_key_check;

alter table public.product_versions
  add constraint product_versions_master_key_check
  check (
    master_key is null
    or (
      master_key ~ '^[A-Za-z0-9._-]+(/[A-Za-z0-9._-]+){0,7}$'
      and master_key !~ '(^|/)\.{1,2}(/|$)'
    )
  );

alter table public.product_versions
  drop constraint if exists product_versions_component_master_check;

alter table public.product_versions
  add constraint product_versions_component_master_check
  check (
    artifact_codes = array['bundle']::text[]
    or master_key is not null
  );

-- 구성품 코드 허용 목록: issuance_jobs 쪽에도 같은 목록을 둔다.
alter table public.issuance_jobs
  drop constraint if exists issuance_jobs_artifact_code_check;

alter table public.issuance_jobs
  add constraint issuance_jobs_artifact_code_check
  check (artifact_code in ('bundle', 'core', 'sheet', 'check'));

create or replace function public.enqueue_order_issuance(
  p_order_id uuid
)
returns integer
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_order_status text;
  v_inserted integer;
begin
  select o.status
  into v_order_status
  from public.orders o
  where o.id = p_order_id
  for update;

  if not found then
    raise exception 'order not found'
      using errcode = 'no_data_found';
  end if;

  if v_order_status <> 'paid' then
    raise exception 'order must be paid before enqueue'
      using errcode = 'check_violation';
  end if;

  if exists (
    select 1
    from public.order_items oi
    where
      oi.order_id = p_order_id
      and oi.product_version_id is null
  ) then
    raise exception 'every order item must pin a product version'
      using errcode = 'check_violation';
  end if;

  if exists (
    select 1
    from public.order_items oi
    join public.product_versions pv
      on pv.id = oi.product_version_id
    where
      oi.order_id = p_order_id
      and (
        pv.product_id <> oi.product_id
        or pv.status <> 'published'
      )
  ) then
    raise exception 'every order item must reference a published version'
      using errcode = 'check_violation';
  end if;

  insert into public.issuance_jobs (
    order_id,
    order_item_id,
    product_id,
    product_version_id,
    artifact_code,
    generation,
    payload_version,
    status,
    max_attempts
  )
  select
    oi.order_id,
    oi.id,
    oi.product_id,
    oi.product_version_id,
    ac.code,
    1,
    1,
    'queued',
    5
  from public.order_items oi
  join public.product_versions pv
    on pv.id = oi.product_version_id
  cross join lateral unnest(pv.artifact_codes) as ac(code)
  where oi.order_id = p_order_id
  on conflict (
    order_item_id,
    product_version_id,
    artifact_code,
    generation
  ) do nothing;

  get diagnostics v_inserted = row_count;

  if v_inserted > 0 then
    perform public.refresh_order_fulfillment(p_order_id);
  end if;

  return v_inserted;
end;
$$;

-- claim 결과에 master_key를 더한다. 반환 형태가 바뀌므로 다시 만든다.
drop function if exists public.claim_issuance_job(text, integer);

create function public.claim_issuance_job(
  p_worker_id text,
  p_lease_seconds integer default 300
)
returns table (
  schema_version integer,
  job_id uuid,
  lease_token uuid,
  attempt integer,
  generation integer,
  order_id uuid,
  order_item_id uuid,
  product_code text,
  product_version text,
  edition_year integer,
  artifact_code text,
  master_key text
)
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_job_id uuid;
  v_order_id uuid;
begin
  if p_worker_id is null or btrim(p_worker_id) = '' then
    raise exception 'worker_id is required'
      using errcode = 'check_violation';
  end if;

  if p_lease_seconds < 60 or p_lease_seconds > 1800 then
    raise exception 'lease_seconds must be between 60 and 1800'
      using errcode = 'check_violation';
  end if;

  select j.id
  into v_job_id
  from public.issuance_jobs j
  join public.orders o on o.id = j.order_id
  where
    o.status = 'paid'
    and j.attempt_count < j.max_attempts
    and (
      j.status = 'queued'
      or (
        j.status = 'retry_wait'
        and j.next_attempt_at <= now()
      )
      or (
        j.status = 'leased'
        and j.lease_expires_at <= now()
      )
    )
  order by j.priority asc, j.created_at asc
  for update of j skip locked
  limit 1;

  if not found then
    return;
  end if;

  update public.issuance_jobs j
  set
    status = 'leased',
    attempt_count = j.attempt_count + 1,
    lease_token = gen_random_uuid(),
    lease_owner = p_worker_id,
    lease_expires_at = now() + make_interval(secs => p_lease_seconds),
    last_error_code = null,
    last_error_detail = null
  where j.id = v_job_id
  returning j.order_id into v_order_id;

  perform public.refresh_order_fulfillment(v_order_id);

  return query
  select
    j.payload_version,
    j.id,
    j.lease_token,
    j.attempt_count,
    j.generation,
    j.order_id,
    j.order_item_id,
    p.code,
    pv.version,
    pv.edition_year,
    j.artifact_code,
    pv.master_key
  from public.issuance_jobs j
  join public.products p on p.id = j.product_id
  join public.product_versions pv on pv.id = j.product_version_id
  where j.id = v_job_id;
end;
$$;

revoke execute on function public.claim_issuance_job(text, integer)
  from public, anon, authenticated;
grant execute on function public.claim_issuance_job(text, integer)
  to service_role;

-- 구성품 하나를 골라 내려받는다. 권한 조건은 기존 2인자 함수와 같다.
create or replace function public.resolve_download_artifact(
  p_user_id uuid,
  p_entitlement_id uuid,
  p_artifact_code text
)
returns table (
  issuance_job_id uuid,
  order_id uuid,
  storage_key text,
  sha256 text,
  size_bytes bigint,
  product_code text,
  product_version text,
  product_title text,
  artifact_code text
)
language sql
stable
security definer
set search_path = ''
as $$
  select
    j.id,
    o.id,
    j.result_storage_key,
    j.result_sha256,
    j.result_size_bytes,
    p.code,
    pv.version,
    p.title,
    j.artifact_code
  from public.entitlements e
  join public.orders o
    on o.id = e.source_order_id
  join public.products p
    on p.id = e.product_id
  join public.product_versions pv
    on pv.id = e.product_version_id
   and pv.product_id = e.product_id
  join public.issuance_jobs j
    on j.order_id = o.id
   and j.product_id = e.product_id
   and j.product_version_id = e.product_version_id
  where e.id = p_entitlement_id
    and e.user_id = p_user_id
    and e.status = 'active'
    and o.user_id = p_user_id
    and o.status = 'paid'
    and o.fulfillment_status = 'ready'
    and j.artifact_code = p_artifact_code
    and j.status = 'succeeded'
    and j.result_storage_key is not null
    and j.result_sha256 is not null
    and j.result_size_bytes is not null
  order by j.generation desc, j.completed_at desc
  limit 1;
$$;

revoke all on function public.resolve_download_artifact(uuid, uuid, text)
  from public, anon, authenticated;
grant execute on function public.resolve_download_artifact(uuid, uuid, text)
  to service_role;

-- 기존 2인자 함수는 'bundle' 상품에만 응답한다. 구성품 상품은 3인자 함수를 쓴다.
create or replace function public.resolve_download_artifact(
  p_user_id uuid,
  p_entitlement_id uuid
)
returns table (
  issuance_job_id uuid,
  order_id uuid,
  storage_key text,
  sha256 text,
  size_bytes bigint,
  product_code text,
  product_version text
)
language sql
stable
security definer
set search_path = ''
as $$
  select
    r.issuance_job_id,
    r.order_id,
    r.storage_key,
    r.sha256,
    r.size_bytes,
    r.product_code,
    r.product_version
  from public.resolve_download_artifact(
    p_user_id,
    p_entitlement_id,
    'bundle'
  ) r;
$$;

revoke all on function public.resolve_download_artifact(uuid, uuid)
  from public, anon, authenticated;
grant execute on function public.resolve_download_artifact(uuid, uuid)
  to service_role;
