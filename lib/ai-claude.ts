import Anthropic from "@anthropic-ai/sdk";

/**
 * AI 해설·실기 채점 재확인에 쓰는 Claude 호출 (서버 전용).
 * Claude API를 직접 부른다 — Max 요금제 API 크레딧은 연결한 콘솔 조직의 API 키로 직접 호출할 때만 적용된다
 * (Vercel AI Gateway를 거치면 게이트웨이 요금으로 청구된다).
 * 자동 재시도 없음: 유료 호출이 겹쳐 청구되지 않게 SDK 재시도를 끈다.
 */
export const CLAUDE_MODEL = "claude-sonnet-5-5";

/** 이미지·글로 된 사용자 입력. 이미지는 base64 PNG */
export type ClaudePart = { type: "text"; text: string } | { type: "image"; base64: string };
export type ClaudeUsage = { inputTokens: number; outputTokens: number };
export type JsonSchema = Record<string, unknown>;

/** 청구 없이 끝난 실패(키 없음·결제·권한·요청 한도·과부하). 사용자가 다시 시도할 수 있다 */
export class ClaudeUnavailableError extends Error {
  constructor(public kind: "no_key" | "billing" | "auth" | "rate_limit" | "overloaded") { super(`claude_unavailable:${kind}`); this.name = "ClaudeUnavailableError"; }
}
/** 모델이 안전 분류로 답하지 않음 */
export class ClaudeRefusalError extends Error {
  constructor(public category: string | null) { super("claude_refusal"); this.name = "ClaudeRefusalError"; }
}

let client: Anthropic | null = null;
export function claudeConfigured() { return Boolean(process.env.ANTHROPIC_API_KEY); }
function getClient() {
  if (!process.env.ANTHROPIC_API_KEY) throw new ClaudeUnavailableError("no_key");
  client ??= new Anthropic({ maxRetries: 0 });
  return client;
}

/** API 오류 가운데 청구되지 않는 것을 ClaudeUnavailableError로 바꾼다. 나머지는 그대로 던진다 */
function classify(error: unknown): never {
  if (error instanceof Anthropic.AuthenticationError || error instanceof Anthropic.PermissionDeniedError) throw new ClaudeUnavailableError("auth");
  if (error instanceof Anthropic.RateLimitError) throw new ClaudeUnavailableError("rate_limit");
  if (error instanceof Anthropic.APIError && error.status === 402) throw new ClaudeUnavailableError("billing");
  if (error instanceof Anthropic.APIError && (error.status === 529 || error.type === "overloaded_error")) throw new ClaudeUnavailableError("overloaded");
  throw error;
}

/**
 * 구조화된 JSON 한 번 받기. 생각(adaptive thinking)은 켠 채 effort로 깊이를 조절한다.
 * schema는 구조화 출력이 지원하는 기본 키워드(type·properties·required·enum·items·additionalProperties)만 쓰고,
 * 길이 같은 세부 조건은 호출한 쪽에서 다시 검사한다.
 */
export async function claudeJson<T>({ system, parts, schema, maxTokens, timeoutMs, effort = "medium", signal }: {
  system: string; parts: ClaudePart[]; schema: JsonSchema; maxTokens: number; timeoutMs: number;
  effort?: "low" | "medium" | "high"; signal?: AbortSignal;
}): Promise<{ output: T; usage: ClaudeUsage }> {
  const anthropic = getClient();
  const content: Anthropic.ContentBlockParam[] = parts.map((part) => part.type === "text"
    ? { type: "text", text: part.text }
    : { type: "image", source: { type: "base64", media_type: "image/png", data: part.base64 } });
  let response: Anthropic.Message;
  try {
    response = await anthropic.messages.create({
      model: CLAUDE_MODEL,
      max_tokens: maxTokens,
      system,
      messages: [{ role: "user", content }],
      output_config: { effort, format: { type: "json_schema", schema } },
    }, { timeout: timeoutMs, signal });
  } catch (error) { classify(error); }
  const usage = { inputTokens: response.usage.input_tokens, outputTokens: response.usage.output_tokens };
  if (response.stop_reason === "refusal") throw new ClaudeRefusalError(response.stop_details?.category ?? null);
  if (response.stop_reason === "max_tokens") throw Object.assign(new Error("claude_max_tokens"), { usage });
  const text = response.content.filter((block): block is Anthropic.TextBlock => block.type === "text").map((block) => block.text).join("");
  try { return { output: JSON.parse(text) as T, usage }; }
  catch { throw Object.assign(new Error("claude_invalid_json"), { usage }); }
}
