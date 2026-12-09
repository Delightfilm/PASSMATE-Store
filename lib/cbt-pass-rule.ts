// 필기 합격 판정 규칙
// 근거: 국가기술자격법 시행령 제20조(검정의 합격 결정 기준), 2026-12-09 국가법령정보센터에서 확인
//  ① 기술사·기능장·기능사 필기: 100점 만점에 60점 이상
//  ② 기사·산업기사 필기: 과목당 100점 만점, 매 과목 40점 이상 + 전 과목 평균 60점 이상
// 그 밖의 시험(서비스 분야·민간·공무원 등)은 종목마다 기준이 달라 시험지에 적힌 합격 점수(passScore)만 쓴다.

export type PassRule =
  | { kind: "subject"; subjectMin: number; average: number }
  | { kind: "total"; pass: number };

export type SubjectScore = { name: string; total: number; right: number; score: number };
export type PassVerdict = {
  rule: PassRule;
  /** 화면에 크게 보여 줄 점수 (기사·산업기사는 과목 평균, 그 밖은 전체 점수) */
  score: number;
  passed: boolean;
  failedSubjects: SubjectScore[];
};

const baseName = (name: string) => name.replace(/\s*[([].*?[)\]]\s*/g, "").trim();

export function passRuleFor(certName: string, fallbackPass = 60): PassRule {
  const name = baseName(certName);
  if (/(기능사|기능장)$/.test(name)) return { kind: "total", pass: 60 };
  if (/기사$/.test(name)) return { kind: "subject", subjectMin: 40, average: 60 };
  return { kind: "total", pass: fallbackPass || 60 };
}

export function judgeAttempt(certName: string, subjects: SubjectScore[], totalScore: number, fallbackPass = 60): PassVerdict {
  const rule = passRuleFor(certName, fallbackPass);
  if (rule.kind === "subject" && subjects.length > 1) {
    const average = subjects.reduce((sum, item) => sum + item.score, 0) / subjects.length;
    const failedSubjects = subjects.filter((item) => item.score < rule.subjectMin);
    return { rule, score: Math.round(average * 10) / 10, passed: !failedSubjects.length && average >= rule.average, failedSubjects };
  }
  const pass = rule.kind === "total" ? rule.pass : rule.average;
  return { rule: { kind: "total", pass }, score: totalScore, passed: totalScore >= pass, failedSubjects: [] };
}

export function formatScore(value: number) { return Number.isInteger(value) ? String(value) : value.toFixed(1); }
