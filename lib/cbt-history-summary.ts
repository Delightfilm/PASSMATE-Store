import type { LocalAttempt, Question } from "./question-bank";
import { isCorrectAnswer } from "./question-bank-answers";

// Only index questions from the filtered history. Keep the first match, just like Array.find.
export function historySummary(questions: readonly Question[], attempts: readonly LocalAttempt[]) {
  const pending = new Set<string>();
  for (const attempt of attempts) for (const id of attempt.questionIds) pending.add(id);
  const byId = new Map<string, Question>();
  for (const question of questions) {
    if (!pending.size) break;
    if (pending.delete(question.id)) byId.set(question.id, question);
  }
  const totals = new Map<string, { correct: number; count: number }>();
  for (const attempt of attempts) {
    for (const id of attempt.questionIds) {
      const question = byId.get(id);
      if (!question) continue;
      const total = totals.get(question.subjectId) ?? { correct: 0, count: 0 };
      total.count++;
      if (isCorrectAnswer(question, attempt.answers?.[id])) total.correct++;
      totals.set(question.subjectId, total);
    }
  }
  const rates = new Map<string, number>();
  for (const [id, total] of totals) rates.set(id, Math.round(total.correct / total.count * 100));
  return { byId, rates };
}
