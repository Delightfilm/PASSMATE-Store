/**
 * 모의시험 출제: 실제 시험지처럼 과목별 문항 수를 맞춰 뽑는다.
 * 기준은 고른 자료 범위 안의 가장 최근 시험지 한 회차다 (과목 순서·과목별 문항 수·시험 시간·합격 기준).
 * 서버나 DB 없이 이미 받은 문제 자료만 쓴다.
 */
export type MockQuestion = { id: string; examId: string; subjectId: string; no: number };
export type MockExamInfo = { id: string; year: number; round: string; questionCount: number; durationMinutes: number; passScore: number };
export type MockQuota = { subjectId: string; count: number; available: number };
export type MockPlan = { reference: MockExamInfo | null; papers: number; total: number; durationMinutes: number; passScore: number; quotas: MockQuota[] };

const DEFAULT_TOTAL = 60;
const DEFAULT_MINUTES = 60;
const DEFAULT_PASS = 60;
/** 과목 구성 기준으로 쓰기에는 너무 작은 시험지(일부만 수록된 회차 등)는 건너뛴다 */
const MIN_REFERENCE_SIZE = 10;
/** 과목 구성을 비교할 최근 회차 수 */
const RECENT_PAPERS = 12;

/** 고르게 섞기 (Fisher–Yates). random을 넘기면 검사에서 같은 결과를 재현할 수 있다 */
export function shuffleFair<T>(items: readonly T[], random: () => number = Math.random): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

function countBySubject(questions: readonly MockQuestion[]) {
  const map = new Map<string, number>();
  for (const q of questions) map.set(q.subjectId, (map.get(q.subjectId) ?? 0) + 1);
  return map;
}

/**
 * pool: 모의시험에 쓸 수 있는 문항 / examsNewestFirst: 같은 자격의 시험지(최근 순)
 * 최근 회차들의 과목 구성대로 몫을 정하고, 보유 문항이 모자란 과목의 부족분은 남는 과목에 나눠 채운다.
 */
export function planMockExam(pool: readonly MockQuestion[], examsNewestFirst: readonly MockExamInfo[]): MockPlan {
  const available = countBySubject(pool);
  const poolExamIds = new Set(pool.map((q) => q.examId));
  let reference: MockExamInfo | null = null;
  let referenceOrder: { subjectId: string; count: number }[] = [];
  // 최근 회차들에서 과목마다 가장 자주 나온 문항 수를 쓴다 (일부 문항이 빠진 회차에 흔들리지 않게, 같으면 큰 값)
  const papers: { exam: MockExamInfo; order: { subjectId: string; count: number }[] }[] = [];
  for (const exam of examsNewestFirst) {
    if (papers.length >= RECENT_PAPERS) break;
    if (!poolExamIds.has(exam.id)) continue;
    const paper = pool.filter((q) => q.examId === exam.id).sort((a, b) => a.no - b.no);
    if (paper.length < MIN_REFERENCE_SIZE) continue;
    const order: { subjectId: string; count: number }[] = [];
    for (const q of paper) {
      const last = order.find((item) => item.subjectId === q.subjectId);
      if (last) last.count += 1; else order.push({ subjectId: q.subjectId, count: 1 });
    }
    papers.push({ exam, order });
  }
  if (papers.length) {
    // 과목 순서는 가장 최근 회차, 그 회차에 없던 과목은 뒤에
    const subjectOrder: string[] = [];
    for (const paper of papers) for (const item of paper.order) if (!subjectOrder.includes(item.subjectId)) subjectOrder.push(item.subjectId);
    referenceOrder = subjectOrder.map((subjectId) => {
      const tally = new Map<number, number>();
      for (const paper of papers) { const n = paper.order.find((item) => item.subjectId === subjectId)?.count ?? 0; tally.set(n, (tally.get(n) ?? 0) + 1); }
      const count = [...tally.entries()].sort((a, b) => b[1] - a[1] || b[0] - a[0])[0][0];
      return { subjectId, count };
    }).filter((item) => item.count > 0);
    const newest = papers[0].exam;
    const size = referenceOrder.reduce((sum, item) => sum + item.count, 0);
    // 시간은 같은 문항 수의 최근 회차, 없으면 최근 회차 시간을 문항 수에 비례해
    const sameSize = papers.find((paper) => paper.exam.questionCount === size)?.exam;
    const minutes = sameSize?.durationMinutes || Math.round((newest.durationMinutes || DEFAULT_MINUTES) * size / Math.max(1, newest.questionCount || size));
    reference = { ...newest, questionCount: size, durationMinutes: minutes };
  }

  const total = Math.min(reference ? reference.questionCount || DEFAULT_TOTAL : DEFAULT_TOTAL, pool.length);
  let quotas: MockQuota[];
  if (reference && referenceOrder.length) {
    // 기준 시험지 비율을 total에 맞춘다 (보통 total = 기준 시험지 문항 수라 그대로)
    const paperSize = referenceOrder.reduce((sum, item) => sum + item.count, 0);
    quotas = referenceOrder.map((item) => ({ subjectId: item.subjectId, count: Math.round((item.count / paperSize) * total), available: available.get(item.subjectId) ?? 0 }));
    // 기준 시험지에 없는 과목은 몫 0으로 뒤에 둔다 (부족분 채울 때만 쓰임)
    for (const [subjectId, count] of available) if (!quotas.some((q) => q.subjectId === subjectId)) quotas.push({ subjectId, count: 0, available: count });
  } else {
    const subjectIds = [...available.keys()];
    const base = Math.floor(total / Math.max(1, subjectIds.length));
    quotas = subjectIds.map((subjectId, i) => ({ subjectId, count: base + (i < total - base * subjectIds.length ? 1 : 0), available: available.get(subjectId) ?? 0 }));
  }

  // 반올림 오차·보유 부족을 맞춘다
  for (const q of quotas) q.count = Math.min(q.count, q.available);
  let missing = total - quotas.reduce((sum, q) => sum + q.count, 0);
  while (missing > 0) {
    const spare = quotas.filter((q) => q.count < q.available).sort((a, b) => (a.count / Math.max(1, a.available)) - (b.count / Math.max(1, b.available)));
    if (!spare.length) break;
    spare[0].count += 1;
    missing -= 1;
  }
  while (missing < 0) {
    const largest = [...quotas].sort((a, b) => b.count - a.count)[0];
    largest.count -= 1;
    missing += 1;
  }

  return {
    reference,
    papers: papers.length,
    total: quotas.reduce((sum, q) => sum + q.count, 0),
    durationMinutes: reference?.durationMinutes || DEFAULT_MINUTES,
    passScore: reference?.passScore || DEFAULT_PASS,
    quotas: quotas.filter((q) => q.count > 0 || q.available > 0),
  };
}

/** 계획대로 과목마다 고르게 섞어 뽑고, 실제 시험지처럼 과목 순서대로 잇는다 */
export function drawMockExam(pool: readonly MockQuestion[], plan: MockPlan, random: () => number = Math.random): string[] {
  return plan.quotas.flatMap((quota) => shuffleFair(pool.filter((q) => q.subjectId === quota.subjectId), random).slice(0, quota.count).map((q) => q.id));
}
