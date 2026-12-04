/** 실기 탭에 보여 줄 필답형 연습 요약. 문항 데이터에서 만든다: node scripts/test-written-practice.mjs --write-summary */
import type { WrittenSummary } from "./written-data";

export const WRITTEN_SUMMARY: Record<string, WrittenSummary> = {
  "전기기사": {
    "count": 12,
    "calc": 10,
    "areas": [
      "수변전설비",
      "단락전류·차단용량",
      "역률 개선",
      "전압강하·전선",
      "조명 설계",
      "예비전원·축전지",
      "시퀀스·논리회로",
      "접지·보호도체(KEC)"
    ],
    "timeLimitSeconds": 9000
  },
  "전기산업기사": {
    "count": 12,
    "calc": 10,
    "areas": [
      "수변전설비",
      "단락전류·차단용량",
      "역률 개선",
      "전압강하·전선",
      "조명 설계",
      "예비전원·축전지",
      "보호협조(KEC)",
      "시퀀스·논리회로",
      "동력설비"
    ],
    "timeLimitSeconds": 7200
  },
  "위험물기능사": {
    "count": 12,
    "calc": 5,
    "areas": [
      "지정수량과 배수",
      "화학반응과 생성 가스",
      "반응량 계산",
      "소요단위",
      "운반 기준",
      "표지·게시판·주의사항",
      "유별 성질과 품명",
      "소화 방법"
    ],
    "timeLimitSeconds": 5400
  },
  "정보처리기사": {
    "count": 12,
    "calc": 0,
    "areas": [
      "프로그래밍 언어 활용",
      "SQL 응용",
      "데이터 입출력 구현",
      "서버프로그램 구현",
      "애플리케이션 테스트 관리",
      "소프트웨어 개발 보안 구축"
    ],
    "timeLimitSeconds": 9000
  }
};
