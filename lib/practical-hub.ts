import { practicalGuides, practicalGuideHref, type PracticalGuide } from "@/lib/practical-guides";
import { WRITTEN_SUMMARY } from "@/lib/practical/written-summary";

/** 실기 종목 목록 (상단 '실기' 서비스의 첫 화면). 서버에서 만들어 검색엔진도 모든 종목 링크를 읽는다 */
export type PracticalHubItem = { slug: string; href: string; label: string };
export type PracticalHubGroup = { id: string; title: string; desc: string; items: PracticalHubItem[] };

function label(guide: PracticalGuide): string {
  const set = WRITTEN_SUMMARY[guide.slug];
  switch (guide.simulator) {
    case "forklift-course": return "코스운전 시뮬레이션";
    case "electric-wiring": return "배선 결선 연습";
    case "precision-measure": return "측정값 읽기 연습";
    case "tool-practice": return guide.tool?.title ?? "연습 도구";
    case "handwork-checklist": return guide.handwork?.drills?.length || guide.handwork?.timings?.length ? "점검표 · 순서 · 시간" : "시험 전 점검표";
    default: return set ? `${guide.examType} ${set.count}문항` : guide.examType;
  }
}

const GROUPS: { id: string; title: string; desc: string; match: (g: PracticalGuide) => boolean }[] = [
  { id: "screen", title: "화면으로 연습", desc: "코스운전·결선·측정·프로그램 작업을 화면에서 해 보고 채점받아요.", match: (g) => ["forklift-course", "electric-wiring", "precision-measure", "tool-practice"].includes(g.simulator ?? "") },
  { id: "written", title: "필답형·답안 연습", desc: "출제기준 범위의 연습 문제를 풀고 바로 채점해요.", match: (g) => ["written-answer", "stage-practice", "bake-process", "drawing-read"].includes(g.simulator ?? "") },
  { id: "handwork", title: "작업형 점검표", desc: "준비물·작업 흐름·실격 기준을 점검하고, 정해진 절차의 순서와 과제 시간을 연습해요.", match: (g) => g.simulator === "handwork-checklist" },
];

export function practicalHubGroups(): PracticalHubGroup[] {
  const used = new Set<string>();
  const groups = GROUPS.map((group) => {
    const items = practicalGuides.filter((g) => !used.has(g.slug) && group.match(g)).map((g) => { used.add(g.slug); return { slug: g.slug, href: practicalGuideHref(g.slug), label: label(g) }; });
    items.sort((a, b) => a.slug.localeCompare(b.slug, "ko"));
    return { id: group.id, title: group.title, desc: group.desc, items };
  });
  const rest = practicalGuides.filter((g) => !used.has(g.slug)).map((g) => ({ slug: g.slug, href: practicalGuideHref(g.slug), label: label(g) }));
  return rest.length ? [...groups, { id: "etc", title: "그 밖의 종목", desc: "", items: rest }] : groups;
}
