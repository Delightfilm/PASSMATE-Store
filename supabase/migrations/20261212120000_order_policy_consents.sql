-- 결제 직전 환불 제한·즉시 제공 동의를 주문에 연결해 서버 시각으로 기록한다.
-- 기존 주문·결제·권한·다운로드 테이블은 바꾸지 않는다. IP·기기 정보는 받지 않는다.
-- 고지 원문은 이 함수가 버전별로 보관하며 lib/legal-config.ts와 같은 문구다.

create table if not exists public.order_policy_consents (
  id bigint generated always as identity primary key,
  order_id uuid not null references public.orders(id) on delete restrict,
  user_id uuid references auth.users(id) on delete set null,
  policy_key text not null
    check (policy_key in ('digital_content_immediate_delivery')),
  policy_version text not null
    check (policy_version ~ '^[0-9]{4}-[0-9]{2}-[0-9]{2}$'),
  notice_text text not null check (length(notice_text) between 1 and 2000),
  notice_sha256 text not null check (notice_sha256 ~ '^[0-9a-f]{64}$'),
  consented_at timestamptz not null default now(),
  constraint order_policy_consents_once
    unique (order_id, policy_key, policy_version)
);

create index if not exists idx_order_policy_consents_user
  on public.order_policy_consents(user_id, consented_at desc);

alter table public.order_policy_consents enable row level security;

revoke all on public.order_policy_consents from anon, authenticated;

drop policy if exists "order_policy_consents_client_deny"
  on public.order_policy_consents;

create policy "order_policy_consents_client_deny"
on public.order_policy_consents
for all
to anon, authenticated
using (false)
with check (false);

create or replace function public.record_order_policy_consent(
  p_user_id uuid,
  p_order_id uuid,
  p_policy_key text,
  p_policy_version text
)
returns table (
  consent_id bigint,
  order_id uuid,
  policy_key text,
  policy_version text,
  notice_sha256 text,
  consented_at timestamptz
)
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_notice text;
  v_order public.orders%rowtype;
begin
  if p_user_id is null or p_order_id is null then
    raise exception 'user and order are required'
      using errcode = 'invalid_parameter_value';
  end if;

  v_notice := case
    when p_policy_key = 'digital_content_immediate_delivery'
      and p_policy_version = '2026-12-11'
    then '디지털 자료는 결제 후 바로 내려받을 수 있으며, 내려받은 뒤에는 단순 변심 환불이 제한됩니다. 자료가 설명과 다르거나 파일 오류가 있으면 환불됩니다. / 위 내용을 확인했으며 즉시 제공에 동의합니다.'
    else null
  end;

  if v_notice is null then
    raise exception 'unknown consent policy or version'
      using errcode = 'invalid_parameter_value';
  end if;

  select o.*
  into v_order
  from public.orders o
  where o.id = p_order_id
  for share;

  if not found or v_order.user_id is distinct from p_user_id then
    raise exception 'order not found'
      using errcode = 'no_data_found';
  end if;

  if v_order.status not in ('pending', 'payment_pending', 'failed') then
    raise exception 'order is not awaiting payment'
      using errcode = 'check_violation';
  end if;

  insert into public.order_policy_consents (
    order_id,
    user_id,
    policy_key,
    policy_version,
    notice_text,
    notice_sha256
  )
  values (
    p_order_id,
    p_user_id,
    p_policy_key,
    p_policy_version,
    v_notice,
    encode(sha256(convert_to(v_notice, 'UTF8')), 'hex')
  )
  on conflict on constraint order_policy_consents_once
  do nothing;

  return query
  select c.id, c.order_id, c.policy_key, c.policy_version,
         c.notice_sha256, c.consented_at
  from public.order_policy_consents c
  where c.order_id = p_order_id
    and c.policy_key = p_policy_key
    and c.policy_version = p_policy_version;
end;
$$;

revoke all on function public.record_order_policy_consent(uuid, uuid, text, text)
  from public, anon, authenticated;

grant execute on function public.record_order_policy_consent(uuid, uuid, text, text)
  to service_role;
