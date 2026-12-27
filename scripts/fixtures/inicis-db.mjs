// Local-only Postgres. Stub the Supabase auth/storage platform, not the order/payment RPCs.
import { createRequire } from "node:module";
import { readFileSync, readdirSync } from "node:fs";
import { resolve } from "node:path";

export async function paymentDatabase() {
  const require = createRequire(resolve(process.env.PM_QA_DEPS || "tmp/inicis-qa", "package.json"));
  const { PGlite } = require("@electric-sql/pglite");
  const { pgcrypto } = require("@electric-sql/pglite/contrib/pgcrypto");
  const db = new PGlite({extensions:{pgcrypto}});
  await db.exec(`
    create role anon; create role authenticated; create role service_role bypassrls;
    create schema auth; create schema storage; create schema extensions;
    create table auth.users(id uuid primary key, email text, raw_user_meta_data jsonb default '{}',raw_app_meta_data jsonb default '{}',created_at timestamptz default now());
    create function auth.uid() returns uuid language sql as $$ select null::uuid $$;
    create function auth.role() returns text language sql as $$ select 'service_role'::text $$;
    create function auth.jwt() returns jsonb language sql as $$ select '{}'::jsonb $$;
    create table storage.buckets(id text primary key, name text, public boolean, updated_at timestamptz, file_size_limit bigint, allowed_mime_types text[]);
    create table storage.objects(id uuid primary key, bucket_id text,name text);
  `);
  const root = new URL("../../supabase/migrations/", import.meta.url);
  for (const file of readdirSync(root).sort()) {
    if (file.includes("_verify_") || !/^(000[1-4]_|20260918|20260919063638|20261210120[01]00|20261212120000)/.test(file)) continue;
    try { await db.exec(readFileSync(new URL(file, root), "utf8")); }
    catch (err) { throw Error(file + " " + err.message + " " + (err.detail||"")); }
  }
  return db;
}
