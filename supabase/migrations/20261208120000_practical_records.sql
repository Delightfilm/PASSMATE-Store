-- 실기 연습 기록을 계정에 보관한다 (2026-12-08).
-- 브라우저 localStorage에 있던 값(최근 기록 목록·누적 통계)을 키 하나당 한 행으로 그대로 저장한다.
-- 본인 행만 읽고 쓸 수 있고, 키 형식·값 크기·계정당 행 수를 제한한다. 기존 표는 건드리지 않는다.

create table if not exists public.practical_records (
  user_id uuid not null references auth.users(id) on delete cascade,
  record_key text not null check (
    char_length(record_key) between 1 and 200
    and (record_key ~ '^passmate:practical:[a-z]+:(runs|stats)$'
      or record_key ~ '^passmate:practical:written:[^:]{1,80}:runs$'
      or record_key = 'passmate.practical.phonetic.v1')
  ),
  value jsonb not null check (jsonb_typeof(value) in ('array', 'object') and pg_column_size(value) <= 65536),
  updated_at timestamptz not null default now(),
  primary key (user_id, record_key)
);

comment on table public.practical_records is '실기 연습 기록(최근 기록·누적 통계). 브라우저 기록과 계정 기록을 합쳐 보관한다.';

create or replace function public.practical_records_limit()
returns trigger
language plpgsql
security invoker
set search_path = ''
as $$
begin
  if (select count(*) from public.practical_records where user_id = new.user_id) >= 200 then
    raise exception 'practical_records_limit' using errcode = 'check_violation';
  end if;
  return new;
end;
$$;

drop trigger if exists practical_records_limit on public.practical_records;
create trigger practical_records_limit before insert on public.practical_records
  for each row execute function public.practical_records_limit();

alter table public.practical_records enable row level security;
revoke all on public.practical_records from anon, authenticated;
grant select, insert, update, delete on public.practical_records to authenticated;
revoke all on function public.practical_records_limit() from public, anon, authenticated;

create policy "users read own practical records" on public.practical_records
  for select to authenticated using ((select auth.uid()) = user_id);
create policy "users insert own practical records" on public.practical_records
  for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "users update own practical records" on public.practical_records
  for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "users delete own practical records" on public.practical_records
  for delete to authenticated using ((select auth.uid()) = user_id);
