// 응시마다 화면에 보여 줄 짧은 정보 (시험지 이름·채점 방식·합격 판정)를 이 브라우저에 따로 둔다.
// 첫 화면은 종목 목록만 불러오므로 회차 이름과 과락 여부를 다시 계산할 수 없어서다.
// 계정 동기화 형식(LocalStore)은 바꾸지 않는다. 없으면 화면이 종목 이름·날짜만 보여 준다.

export type AttemptMeta = {
  /** 예: "2022년 2회" */
  label?: string;
  verdict?: "pass" | "fail" | "cutoff";
  /** 과락 과목 수 */
  cutoffCount?: number;
  /** 판정에 쓴 점수 (기사·산업기사는 과목 평균) */
  score?: number;
};

const KEY = "cbt-attempt-meta";
const LIMIT = 200;

export function readAttemptMeta(): Record<string, AttemptMeta> {
  try {
    const value = JSON.parse(localStorage.getItem(KEY) || "{}");
    return value && typeof value === "object" && !Array.isArray(value) ? value as Record<string, AttemptMeta> : {};
  } catch { return {}; }
}

export function writeAttemptMeta(attemptId: string, patch: AttemptMeta) {
  try {
    const all = readAttemptMeta();
    const next = { ...all, [attemptId]: { ...all[attemptId], ...patch } };
    const keys = Object.keys(next);
    if (keys.length > LIMIT) keys.slice(0, keys.length - LIMIT).forEach((key) => delete next[key]);
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch { /* 저장소가 막혀 있으면 표시만 줄어든다 */ }
}
