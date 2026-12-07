/**
 * 제과기능사·제빵기능사 실기(작업형) 공개 과제 요약.
 * 출처: Q-Net 공개문제 2026년도 (제과기능사 artlSeq 5250954, 제빵기능사 artlSeq 5250955, 2026-07-10 게시), 한국산업인력공단 저작물.
 * 과제별 문제지에서 시험시간·계량 시간·반죽법·반죽온도·분할·개수 같은 사실만 골라 PASSMATE 문장으로 다시 썼다.
 * 문제지 문장과 배합표는 옮기지 않았다 (분할 무게·개수처럼 요구사항 문장에 직접 적힌 값만 사용).
 * 2026년도 변경: 제출 수량 기준을 요구사항에 명시, 모양별 수량 미준수도 실격, 위생복장 세부기준 공지.
 */

export type BakeTask = {
  field: "제과" | "제빵";
  /** 문제지의 과제 번호 (동그라미 숫자) */
  no: number;
  name: string;
  /** 시험시간(분) */
  minutes: number;
  /** 요구사항 1)의 재료 계량 시간(분) */
  weighMinutes: number;
  /** 문제지에 적힌 반죽법 */
  method: string;
  /** 표준 반죽온도(℃). 문제지에 없으면 null */
  doughTempC: number | null;
  /** 꼭 기억할 요구사항 (PASSMATE 요약) */
  points: string[];
};

export const BAKE_TASKS: BakeTask[] = [
  // ---------- 제과기능사 ----------
  {
    field: "제과", no: 1, name: "초코머핀(초코컵케이크)", minutes: 110, weighMinutes: 11, method: "크림법", doughTempC: 24,
    points: ["초코칩이 제품 속에 고르게 퍼지게 섞기", "감독위원이 정해 주는 팬 개수에 맞춰 알맞은 양씩 팬닝", "반죽은 남기지 않고 전량 성형"],
  },
  {
    field: "제과", no: 2, name: "버터스펀지케이크(별립법)", minutes: 110, weighMinutes: 8, method: "별립법", doughTempC: 23,
    points: ["반죽 비중 측정", "제시된 팬에 알맞게 분할", "반죽은 전량 성형"],
  },
  {
    field: "제과", no: 3, name: "젤리롤케이크", minutes: 90, weighMinutes: 8, method: "공립법", doughTempC: 23,
    points: ["반죽 비중 측정", "캐러멜 색소로 무늬를 내야 함 — 빠뜨리면 껍질 평가 0점", "충전용 잼은 계량 시간에서 제외"],
  },
  {
    field: "제과", no: 4, name: "소프트롤 케이크", minutes: 110, weighMinutes: 10, method: "별립법", doughTempC: 22,
    points: ["반죽 비중 측정", "캐러멜 색소 무늬 필수 — 빠뜨리면 껍질 평가 0점", "충전용 잼은 계량 시간에서 제외"],
  },
  {
    field: "제과", no: 5, name: "버터스펀지케이크(공립법)", minutes: 110, weighMinutes: 6, method: "공립법", doughTempC: 25,
    points: ["반죽 비중 측정", "제시된 팬에 알맞게 분할", "같은 이름의 별립법 과제와 반죽법·온도(25℃ vs 23℃)가 다름"],
  },
  {
    field: "제과", no: 6, name: "마드레느", minutes: 110, weighMinutes: 7, method: "1단계법(변형, 버터를 녹여 넣음)", doughTempC: 24,
    points: ["수작업으로 반죽", "반죽은 실온에서 휴지", "제시된 팬에 알맞은 양을 채우고 전량 성형"],
  },
  {
    field: "제과", no: 7, name: "쇼트브레드 쿠키", minutes: 120, weighMinutes: 9, method: "크림법(수작업)", doughTempC: 20,
    points: ["정형기로 두께 0.7~0.8 cm, 지름 5~6 cm 정도로 찍기", "제시된 팬 2개에 전량 성형", "달걀노른자칠로 무늬 — 달걀 7개 중 3개는 노른자칠용"],
  },
  {
    // 반죽법 이름은 적혀 있지 않고 껍질 반죽을 수작업으로 하라고만 되어 있다
    field: "제과", no: 8, name: "슈", minutes: 120, weighMinutes: 5, method: "수작업(반죽법 이름 없음)", doughTempC: null,
    points: ["껍질 반죽은 수작업", "지름 3 cm 안팎의 원형으로 짜기", "구운 껍질에 커스터드 크림을 넣어 완성(크림은 계량 시간에서 제외)"],
  },
  {
    field: "제과", no: 9, name: "브라우니", minutes: 110, weighMinutes: 9, method: "1단계 변형반죽법(버터·초콜릿을 함께 녹여 넣음)", doughTempC: 27,
    points: ["수작업으로 반죽", "3호 원형팬 2개에 팬닝", "구운 호두를 반은 반죽에, 반은 윗면 토핑으로"],
  },
  {
    field: "제과", no: 10, name: "과일 케이크", minutes: 150, weighMinutes: 13, method: "별립법", doughTempC: 23,
    points: ["제과 과제 중 계량 시간이 가장 긴 과제(13분)", "제시된 팬에 알맞게 분할", "반죽은 전량 성형"],
  },
  {
    field: "제과", no: 11, name: "파운드 케이크", minutes: 150, weighMinutes: 9, method: "크림법", doughTempC: 23,
    points: ["반죽 비중 측정", "윗면이 터진 제품으로 만들기", "반죽은 전량 성형"],
  },
  {
    // 반죽법 이름 대신 '머랭을 사용하는 반죽'이라고만 적혀 있다
    field: "제과", no: 12, name: "다쿠와즈", minutes: 110, weighMinutes: 5, method: "머랭 반죽(반죽법 이름 없음)", doughTempC: null,
    points: ["표피가 갈라지는 다쿠와즈", "2개를 크림으로 붙여 1조로 완성(샌드용 크림은 계량 시간에서 제외)", "반죽은 전량 성형"],
  },
  {
    field: "제과", no: 13, name: "타르트", minutes: 140, weighMinutes: 5, method: "크림법", doughTempC: 20,
    points: ["계량 5분은 반죽 재료만 — 충전물·토핑은 휴지 시간에 준비", "냉장 휴지 20~30분, 두께 3 mm 정도로 밀어 팬에 성형", "아몬드크림을 팬 용적의 60~70% 채우고 8개 성형, 광택제로 마무리"],
  },
  {
    field: "제과", no: 14, name: "흑미롤케이크(공립법)", minutes: 110, weighMinutes: 7, method: "공립법", doughTempC: 25,
    points: ["반죽 비중 측정", "시트 밑면이 윗면이 되게 말기", "충전용 생크림은 계량 시간에서 제외"],
  },
  {
    field: "제과", no: 15, name: "시퐁 케이크(시퐁법)", minutes: 100, weighMinutes: 8, method: "시퐁법", doughTempC: 23,
    points: ["반죽 비중 측정", "시퐁팬에 분할해 굽기", "반죽은 전량 성형"],
  },
  {
    field: "제과", no: 16, name: "마데라(컵) 케이크", minutes: 120, weighMinutes: 9, method: "크림법", doughTempC: 24,
    points: ["감독위원이 정해 주는 팬 개수에 맞춰 팬닝", "적포도주 퐁당을 1회 바르기(퐁당 재료는 계량 시간에서 제외)", "반죽은 전량 성형"],
  },
  {
    field: "제과", no: 17, name: "버터쿠키", minutes: 120, weighMinutes: 6, method: "크림법(수작업)", doughTempC: 22,
    points: ["별모양깍지를 끼운 짤주머니 사용", "8자·장미 모양 2가지로 짜기", "반죽은 전량 성형"],
  },
  {
    field: "제과", no: 18, name: "치즈 케이크", minutes: 150, weighMinutes: 9, method: "별립법", doughTempC: 20,
    points: ["반죽 비중 측정", "중탕으로 굽기", "감독위원이 정해 주는 팬 개수에 맞게 분할"],
  },
  {
    // 반죽법 이름 대신 '결이 있는 껍질을 손반죽으로'라고 적혀 있다
    field: "제과", no: 19, name: "호두 파이", minutes: 150, weighMinutes: 7, method: "손반죽(결 있는 껍질, 반죽법 이름 없음)", doughTempC: null,
    points: ["계량 7분은 껍질 재료만 — 충전물은 계량 시간에서 제외하고 각자 제조", "껍질은 냉장 휴지, 호두는 구워서 사용", "제시된 팬 7개에 맞게 껍질 제조, 충전물 층이 선명하게"],
  },
  {
    field: "제과", no: 20, name: "초코롤케이크", minutes: 110, weighMinutes: 7, method: "공립법", doughTempC: 24,
    points: ["반죽 비중 측정 후 제시된 철판에 팬닝", "가나슈를 만들어 전량 사용(충전 재료는 계량 시간에서 제외)", "구운 윗면에 가나슈를 바르고 말기 — 반대로 말면 감점"],
  },

  // ---------- 제빵기능사 ----------
  {
    field: "제빵", no: 1, name: "빵도넛", minutes: 180, weighMinutes: 12, method: "스트레이트법", doughTempC: 27,
    points: ["유지는 클린업 단계에 넣기", "46 g씩 분할", "8자형 22개 + 트위스트형 22개 — 모양별 개수가 틀려도 실격"],
  },
  {
    field: "제빵", no: 2, name: "소시지빵", minutes: 210, weighMinutes: 10, method: "스트레이트법", doughTempC: 27,
    points: ["계량 10분은 반죽 재료만 — 토핑·충전물은 휴지·발효 시간에 준비", "70 g씩 분할", "낙엽모양 6개 + 꽃잎모양 6개, 완제품 12개 제출"],
  },
  {
    field: "제빵", no: 3, name: "식빵(비상스트레이트법)", minutes: 160, weighMinutes: 8, method: "비상스트레이트법", doughTempC: 30,
    points: ["반죽온도 30℃", "표준 분할 170 g, 3개를 1덩이 식빵으로", "팬 용량을 보고 분할 무게 결정, 전량 성형"],
  },
  {
    field: "제빵", no: 4, name: "단팥빵(비상스트레이트법)", minutes: 180, weighMinutes: 9, method: "비상스트레이트법", doughTempC: 30,
    points: ["유지는 클린업 단계에 넣고 반죽온도 30℃", "반죽 50 g에 팥앙금 40 g", "24개 성형, 남은 반죽은 따로 제출"],
  },
  {
    field: "제빵", no: 5, name: "그리시니", minutes: 150, weighMinutes: 8, method: "스트레이트법(전 재료 동시 투입)", doughTempC: 27,
    points: ["모든 재료를 한꺼번에 넣고 믹싱", "30 g씩 분할해 35~40 cm 길이로 성형", "반죽은 전량 성형"],
  },
  {
    field: "제빵", no: 6, name: "밤식빵", minutes: 220, weighMinutes: 10, method: "스트레이트법", doughTempC: 27,
    points: ["450 g 분할에 통조림 밤 80 g을 넣어 한 덩이(one loaf)로", "토핑물을 만들어 굽기 전에 바르고 아몬드 뿌리기(토핑은 계량 시간에서 제외)", "반죽은 전량 성형"],
  },
  {
    field: "제빵", no: 7, name: "베이글", minutes: 210, weighMinutes: 7, method: "스트레이트법", doughTempC: 27,
    points: ["80 g씩 분할해 링 모양", "2차 발효 뒤 끓는 물에 데쳐 팬닝", "팬 2개에 완제품 16개 제출, 남은 반죽은 따로 제출"],
  },
  {
    field: "제빵", no: 8, name: "스위트롤", minutes: 210, weighMinutes: 9, method: "스트레이트법", doughTempC: 27,
    points: ["유지는 클린업 단계에 넣기", "야자잎형 12개 + 트리플리프(세잎새형) 9개", "계피설탕은 각자 만들어 사용(계량 시간에서 제외)"],
  },
  {
    field: "제빵", no: 9, name: "우유식빵", minutes: 220, weighMinutes: 8, method: "스트레이트법", doughTempC: 27,
    points: ["유지는 클린업 단계에 넣기", "표준 분할 180 g, 3개를 1덩이 식빵으로", "반죽은 전량 성형"],
  },
  {
    field: "제빵", no: 10, name: "단과자빵(트위스트형)", minutes: 210, weighMinutes: 9, method: "스트레이트법", doughTempC: 27,
    points: ["유지는 클린업 단계에 넣기", "50 g씩 분할", "8자형 12개 + 달팽이형 12개, 완제품 24개 제출"],
  },
  {
    field: "제빵", no: 11, name: "단과자빵(크림빵)", minutes: 210, weighMinutes: 9, method: "스트레이트법", doughTempC: 27,
    points: ["유지는 클린업 단계에 넣기", "반죽 46 g, 크림 30 g (2026년도에 45 g → 46 g으로 바뀜)", "12개는 크림을 넣고 굽고, 12개는 크림 없이 반달형"],
  },
  {
    field: "제빵", no: 12, name: "풀만식빵", minutes: 220, weighMinutes: 9, method: "스트레이트법", doughTempC: 27,
    points: ["유지는 클린업 단계에 넣기", "표준 분할 250 g, 2개를 1덩이 식빵으로", "팬 용량을 보고 분할 무게 결정, 전량 성형"],
  },
  {
    field: "제빵", no: 13, name: "단과자빵(소보로빵)", minutes: 210, weighMinutes: 9, method: "스트레이트법", doughTempC: 27,
    points: ["유지는 클린업 단계에 넣기", "반죽 50 g에 소보로 약 30 g, 소보로는 직접 제조(계량 시간에서 제외)", "24개 성형, 남은 토핑용 소보로는 따로 제출"],
  },
  {
    field: "제빵", no: 14, name: "쌀식빵", minutes: 220, weighMinutes: 9, method: "스트레이트법", doughTempC: 27,
    points: ["유지는 클린업 단계에 넣기", "198 g씩 분할, 3개를 1덩이 식빵으로", "반죽은 전량 성형"],
  },
  {
    field: "제빵", no: 15, name: "호밀빵", minutes: 210, weighMinutes: 10, method: "스트레이트법", doughTempC: 25,
    points: ["반죽온도 25℃ (대부분 과제의 27℃와 다름)", "표준 분할 330 g", "타원형(럭비공 모양)에 가운데 일자 칼집"],
  },
  {
    field: "제빵", no: 16, name: "버터톱 식빵", minutes: 210, weighMinutes: 9, method: "스트레이트법", doughTempC: 27,
    points: ["유지는 클린업 단계에 넣기", "460 g 한 덩이(one loaf) 5개", "윗면을 길게 자르고 버터를 짜 넣기(바르기용 버터는 계량 시간에서 제외)"],
  },
  {
    field: "제빵", no: 17, name: "옥수수식빵", minutes: 220, weighMinutes: 10, method: "스트레이트법", doughTempC: 27,
    points: ["유지는 클린업 단계에 넣기", "표준 분할 180 g, 3개를 1덩이 식빵으로", "반죽은 전량 성형"],
  },
  {
    field: "제빵", no: 18, name: "모카빵", minutes: 210, weighMinutes: 11, method: "스트레이트법", doughTempC: 27,
    points: ["유지는 클린업 단계에 넣기", "반죽 250 g에 토핑용 비스킷 100 g, 비스킷은 직접 제조(계량 시간에서 제외)", "타원형(럭비공 모양) 완제품 6개 제출"],
  },
  {
    field: "제빵", no: 19, name: "버터롤", minutes: 210, weighMinutes: 9, method: "스트레이트법", doughTempC: 27,
    points: ["유지는 클린업 단계에 넣기", "50 g씩 분할해 번데기 모양", "24개 성형해 제출"],
  },
  {
    field: "제빵", no: 20, name: "통밀빵", minutes: 210, weighMinutes: 10, method: "스트레이트법", doughTempC: 25,
    points: ["반죽온도 25℃", "표준 분할 200 g, 22~23 cm 밀대(봉)형", "표면에 물을 바르고 오트밀 묻히기(토핑용 오트밀은 계량 시간에서 제외), 8개 성형해 제출"],
  },
];
