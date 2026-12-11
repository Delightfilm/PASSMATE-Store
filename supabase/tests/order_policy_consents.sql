-- PASSMATE 결제 동의 기록(order_policy_consents) 회귀 검사.
-- 소유자만 기록, 같은 주문·버전은 한 건, 결제 대기 주문만, 고지 해시·서버 시각 저장,
-- 브라우저 역할의 테이블·함수 권한 없음.

do $$
declare
  v_user_id uuid := gen_random_uuid();
  v_other_user_id uuid := gen_random_uuid();
  v_order_id uuid;
  v_closed_order_id uuid;
  v_first record;
  v_second record;
  v_count integer;
  v_blocked boolean;
  v_expected_notice text :=
    '디지털 자료는 결제 후 바로 내려받을 수 있으며, 내려받은 뒤에는 단순 변심 환불이 제한됩니다. 자료가 설명과 다르거나 파일 오류가 있으면 환불됩니다. / 위 내용을 확인했으며 즉시 제공에 동의합니다.';
begin
  insert into auth.users (id, email)
  values
    (v_user_id, format('consent-%s@example.invalid', v_user_id)),
    (v_other_user_id, format('consent-other-%s@example.invalid', v_other_user_id));

  insert into public.orders (user_id, status, channel, total_amount_krw, currency)
  values (v_user_id, 'pending', 'direct', 5900, 'KRW')
  returning id into v_order_id;

  insert into public.orders (user_id, status, channel, total_amount_krw, currency)
  values (v_user_id, 'cancelled', 'direct', 5900, 'KRW')
  returning id into v_closed_order_id;

  select * into v_first
  from public.record_order_policy_consent(
    v_user_id, v_order_id, 'digital_content_immediate_delivery', '2026-12-11');

  if v_first.consent_id is null or v_first.order_id <> v_order_id then
    raise exception 'consent was not recorded';
  end if;

  if v_first.notice_sha256 <> encode(sha256(convert_to(v_expected_notice, 'UTF8')), 'hex') then
    raise exception 'notice hash does not match the published notice';
  end if;

  if v_first.consented_at is null or v_first.consented_at > now() then
    raise exception 'consent time must be the server time';
  end if;

  select * into v_second
  from public.record_order_policy_consent(
    v_user_id, v_order_id, 'digital_content_immediate_delivery', '2026-12-11');

  select count(*) into v_count
  from public.order_policy_consents where order_id = v_order_id;

  if v_second.consent_id <> v_first.consent_id or v_count <> 1 then
    raise exception 'repeated consent must return the first record';
  end if;

  v_blocked := false;
  begin
    perform public.record_order_policy_consent(
      v_other_user_id, v_order_id, 'digital_content_immediate_delivery', '2026-12-11');
  exception when no_data_found then
    v_blocked := true;
  end;
  if not v_blocked then
    raise exception 'another user could record consent for the order';
  end if;

  v_blocked := false;
  begin
    perform public.record_order_policy_consent(
      v_user_id, v_order_id, 'digital_content_immediate_delivery', '2099-01-01');
  exception when invalid_parameter_value then
    v_blocked := true;
  end;
  if not v_blocked then
    raise exception 'unknown notice version was accepted';
  end if;

  v_blocked := false;
  begin
    perform public.record_order_policy_consent(
      v_user_id, v_closed_order_id, 'digital_content_immediate_delivery', '2026-12-11');
  exception when check_violation then
    v_blocked := true;
  end;
  if not v_blocked then
    raise exception 'consent was accepted for an order not awaiting payment';
  end if;

  if has_table_privilege('authenticated', 'public.order_policy_consents', 'select')
    or has_table_privilege('authenticated', 'public.order_policy_consents', 'insert')
    or has_table_privilege('anon', 'public.order_policy_consents', 'select')
    or has_function_privilege('authenticated',
      'public.record_order_policy_consent(uuid, uuid, text, text)', 'execute')
    or has_function_privilege('anon',
      'public.record_order_policy_consent(uuid, uuid, text, text)', 'execute')
  then
    raise exception 'browser roles must not reach consent records directly';
  end if;

  delete from public.order_policy_consents where order_id = v_order_id;
  delete from public.orders where id in (v_order_id, v_closed_order_id);
  delete from auth.users where id in (v_user_id, v_other_user_id);
end;
$$;

select 'PASSMATE order policy consent test passed' as result;
