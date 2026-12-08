"use client";

import { getSupabaseBrowserClient } from "@/lib/supabase-browser";
import { isPracticalRecordKey, mergePracticalRecord, sameRecord } from "./record-merge";
import { PRACTICAL_SYNCED_EVENT, PRACTICAL_WRITE_EVENT } from "./record-events";

/**
 * 실기 연습 기록의 계정 동기화 (동기화 부품이 필요할 때만 불러온다).
 * 로그인한 경우에만 동작하고, 실패해도 브라우저 기록은 그대로 둔다 (다음 기회에 다시 맞춘다).
 */

const TABLE = "practical_records";

type Row = { record_key: string; value: unknown };

function readLocal(key: string): unknown {
  try { const raw = window.localStorage.getItem(key); return raw ? JSON.parse(raw) : undefined; } catch { return undefined; }
}

function localKeys(): string[] {
  const keys: string[] = [];
  try {
    for (let i = 0; i < window.localStorage.length; i += 1) {
      const key = window.localStorage.key(i);
      if (key && isPracticalRecordKey(key)) keys.push(key);
    }
  } catch { /* 저장소를 못 읽으면 계정 값만 받는다 */ }
  return keys;
}

/** guest: 로그인 안 함 · saved: 계정과 맞춤 · unavailable: 계정 저장소를 못 씀 (표가 아직 없거나 연결 실패) */
export type PracticalAccountState = "guest" | "saved" | "unavailable";

let running: Promise<PracticalAccountState> | null = null;
let again = false;

async function runSync(): Promise<PracticalAccountState> {
  const supabase = getSupabaseBrowserClient();
  const { data } = await supabase.auth.getSession();
  const userId = data.session?.user.id;
  if (!userId) return "guest";

  const { data: rows, error } = await supabase.from(TABLE).select("record_key,value").eq("user_id", userId).limit(200).returns<Row[]>();
  if (error) return "unavailable";
  const remote = new Map((rows ?? []).filter((row) => isPracticalRecordKey(row.record_key)).map((row) => [row.record_key, row.value]));

  const uploads: { user_id: string; record_key: string; value: unknown; updated_at: string }[] = [];
  let changed = false;
  const now = new Date().toISOString();
  for (const key of new Set([...localKeys(), ...remote.keys()])) {
    const local = readLocal(key);
    const merged = mergePracticalRecord(key, local, remote.get(key));
    if (merged === undefined) continue;
    if (!sameRecord(merged, local)) {
      try { window.localStorage.setItem(key, JSON.stringify(merged)); changed = true; } catch { /* 계정 값만 갱신 */ }
    }
    if (!sameRecord(merged, remote.get(key))) uploads.push({ user_id: userId, record_key: key, value: merged, updated_at: now });
  }
  if (changed) window.dispatchEvent(new Event(PRACTICAL_SYNCED_EVENT));
  if (uploads.length > 0) {
    const { error: saveError } = await supabase.from(TABLE).upsert(uploads.slice(0, 200), { onConflict: "user_id,record_key" });
    if (saveError) return "unavailable";
  }
  return "saved";
}

/** 지금 맞춘다 (동시에 여러 번 불려도 한 번씩 차례로) */
export function syncPracticalRecords(): Promise<PracticalAccountState> {
  if (running) { again = true; return running; }
  running = runSync().catch((): PracticalAccountState => "unavailable").finally(() => {
    running = null;
    if (again) { again = false; void syncPracticalRecords(); }
  });
  return running;
}

/**
 * 화면에 붙어 있는 동안: 처음 한 번 맞추고, 로그인하면 다시 맞추고, 기록 저장 신호가 오면 잠시 모았다가 올린다.
 * onState로 계정 저장 상태를 알린다. 돌려준 함수로 정리한다.
 */
export function watchPracticalRecords(onState: (state: PracticalAccountState) => void): () => void {
  const supabase = getSupabaseBrowserClient();
  let timer: number | undefined;
  let signedIn = false;
  let alive = true;
  const run = () => { void syncPracticalRecords().then((state) => { if (alive) onState(state); }); };
  const onWrite = () => { if (!signedIn) return; window.clearTimeout(timer); timer = window.setTimeout(() => { timer = undefined; run(); }, 1200); };
  const flush = () => { if (signedIn && document.visibilityState === "hidden" && timer !== undefined) { window.clearTimeout(timer); timer = undefined; run(); } };
  void supabase.auth.getSession().then(({ data }) => {
    signedIn = Boolean(data.session?.user.id);
    if (signedIn) run(); else if (alive) onState("guest");
  });
  const { data: listener } = supabase.auth.onAuthStateChange((event, session) => {
    const next = Boolean(session?.user.id);
    if (!next && signedIn) { signedIn = false; if (alive) onState("guest"); }
    if (next && (!signedIn || event === "SIGNED_IN")) { signedIn = true; run(); }
  });
  window.addEventListener(PRACTICAL_WRITE_EVENT, onWrite);
  document.addEventListener("visibilitychange", flush);
  return () => {
    alive = false;
    window.clearTimeout(timer);
    window.removeEventListener(PRACTICAL_WRITE_EVENT, onWrite);
    document.removeEventListener("visibilitychange", flush);
    listener.subscription.unsubscribe();
  };
}
