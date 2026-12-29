export type Drill = {
  id: string;
  concept: string;
  question: string;
  assumption: string;
  formula: string;
  answer: string;
  mistake: string;
  result: {value:number; unit:string};
};

export function checkNumber(input: string, item: Pick<Drill,"answer"|"result">) {
  const text=input.trim().replace(/^−/, "-");
  if(!/^-?(?:(?:\d+|\d{1,3}(?:,\d{3})+)(?:\.\d+)?|\.\d+)$/.test(text)) return "invalid";
  const value=Number(text.replaceAll(",",""));
  if(!Number.isFinite(value)) return "invalid";
  const expected=item.result.value;
  const match=item.answer.replaceAll(",","").match(/-?\d+(?:\.(\d+))?/);
  // Only the displayed precision of a rounded example can relax equality.
  if (match && Number(match[0]) !== expected && item.answer.includes("약")) {
    const precision=match[1]?.length ?? 0;
    return value.toFixed(precision)===Number(match[0]).toFixed(precision) ? "correct" : "retry";
  }
  return value===expected ? "correct" : "retry";
}
