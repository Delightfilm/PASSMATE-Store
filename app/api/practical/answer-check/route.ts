import { ClaudeRefusalError, ClaudeUnavailableError } from "@/lib/ai-claude";
import { aiCheckItem, validChecks } from "@/lib/practical/written-ai-check";
import { findWrittenSet } from "@/lib/practical/written-data";

/**
 * 실기 필답형 AI 재확인: 자동 채점이 틀렸다고 본 답과 서술형 답을 Claude가 다시 판정한다.
 * 문항·정답은 서버 데이터에서만 읽고, 브라우저가 보낸 것은 칸 번호와 수험자 답뿐이다.
 */
export const runtime = "nodejs";
export const maxDuration = 60;

const MAX_BODY = 8_000;
// 같은 서버 인스턴스 안에서 주소당 10분에 30번까지 (남용으로 크레딧이 새지 않게)
const WINDOW_MS = 10 * 60_000;
const LIMIT = 30;
const recent = new Map<string, number[]>();
function limited(key: string) {
  const now = Date.now();
  const list = (recent.get(key) ?? []).filter((at) => now - at < WINDOW_MS);
  if (list.length >= LIMIT) { recent.set(key, list); return true; }
  list.push(now); recent.set(key, list);
  if (recent.size > 5_000) for (const [k, v] of recent) if (!v.some((at) => now - at < WINDOW_MS)) recent.delete(k);
  return false;
}

const reply = (body: unknown, status = 200) => Response.json(body, { status, headers: { "Cache-Control": "no-store" } });

export async function POST(request: Request) {
  // 다른 사이트에서 이 주소로 보내는 요청은 막는다
  const origin = request.headers.get("origin");
  const originHost = (() => { try { return origin ? new URL(origin).host : null; } catch { return ""; } })();
  if (originHost !== null && originHost !== new URL(request.url).host) return reply({ error: "허용되지 않은 요청입니다." }, 403);
  if (!request.headers.get("content-type")?.includes("application/json")) return reply({ error: "JSON 요청만 사용할 수 있습니다." }, 415);
  const raw = await request.text();
  if (raw.length > MAX_BODY) return reply({ error: "요청이 너무 큽니다." }, 413);
  let body: { slug?: unknown; itemId?: unknown; checks?: unknown };
  try { body = JSON.parse(raw); } catch { return reply({ error: "요청 형식이 올바르지 않습니다." }, 400); }
  if (typeof body.slug !== "string" || typeof body.itemId !== "string") return reply({ error: "문항 정보가 올바르지 않습니다." }, 400);
  const set = findWrittenSet(body.slug);
  const item = set?.items.find((candidate) => candidate.id === body.itemId);
  if (!item) return reply({ error: "문항을 찾을 수 없습니다." }, 404);
  const checks = validChecks(item, body.checks);
  if (!checks) return reply({ error: "다시 확인할 답이 없습니다." }, 400);
  const client = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (limited(client)) return reply({ error: "잠시 후 다시 시도해 주세요." }, 429);
  try {
    const { results, usage } = await aiCheckItem(item, checks);
    // 답 내용·문항 본문은 남기지 않는다
    console.info("practical_ai_check", { slug: set!.slug, item: item.id, blanks: checks.length, verdicts: results.map((r) => r.verdict), usage });
    return reply({ results });
  } catch (error) {
    if (error instanceof ClaudeUnavailableError) return reply({ error: "AI 확인을 지금 사용할 수 없어요. 잠시 후 다시 시도해 주세요." }, 503);
    if (error instanceof ClaudeRefusalError) return reply({ error: "이 답은 AI가 판정하지 않았어요. 해설과 비교해 직접 확인해 주세요." }, 422);
    console.error("practical_ai_check_failed", { slug: set!.slug, item: item.id, kind: error instanceof Error ? error.name : "other" });
    return reply({ error: "AI 확인에 실패했어요. 해설과 비교해 직접 확인해 주세요." }, 502);
  }
}
