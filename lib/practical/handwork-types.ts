/**
 * 손작업(작업형) 종목의 실기 점검표 자료.
 * 근거: Q-Net 종목정보(시험정보 탭)와 Q-Net에 올라온 공개문제 파일. 사본·추출 글자는 외곽
 * reports/practical-handwork-sources-20261208/ 에 보관한다. 공개문제 문장은 옮기지 않고 사실만 PASSMATE 문장으로 쓴다.
 * 화면으로 실제 작업을 연습할 수는 없으므로, 시험 방식·준비물·작업 흐름·실격 기준을 점검하는 용도다.
 */
export type HandworkStep = { title: string; actions: string[] };
export type HandworkRuleGroup = { title: string; items: string[] };

export type HandworkInfo = {
  /** CBT 종목 slug (Q-Net 종목명과 같다) */
  slug: string;
  /** Q-Net 종목 코드 */
  jmCd: string;
  /** 실기 과목명 (Q-Net 종목정보) */
  subject: string;
  /** 실기 검정방법 (Q-Net 종목정보 표기를 줄인 것). 예: "작업형(2시간 정도)" */
  method: string;
  /** 화면에 보일 시험 시간. 예: "2시간 정도" */
  time: string;
  /** 시험 시간(초). 정보가 범위면 큰 값. 모르면 0 */
  seconds: number;
  /** 합격 기준. 예: "100점 만점 60점 이상" */
  pass: string;
  /** 두세 문장의 소개 (PASSMATE 문장, 해요체) */
  introduction: string;
  /** Q-Net '작업형 실기시험 기본정보' (있을 때만) */
  safety?: { grade?: string; equipment: string[]; protective: string[]; scored?: string[] };
  /** 공개문제에 나온 과제·작품 이름 (없으면 생략) */
  tasks?: string[];
  /** 작업 흐름: 공개문제 요구사항을 바탕으로 큰 단계만 (없으면 빈 배열) */
  steps: HandworkStep[];
  /** 실격·채점 제외·오작 기준 등 (공개문제 수험자 유의사항 기준, 없으면 빈 배열) */
  rules: HandworkRuleGroup[];
  /** 시험 당일 점검: 지참물·복장·보호구·시간 관리 (근거 있는 것만) */
  prepare: string[];
  /** 출제경향 등 종목정보 안내 (PASSMATE 문장) */
  notes?: string[];
  /** Q-Net에 올라온 공개문제 파일 이름 (출처 표시용). 공개문제가 없으면 생략 */
  openFiles?: string[];
  /**
   * 순서 맞추기 연습: 공개문제에 순서가 정해진 절차가 있을 때만 (예: 과제 진행 순서, 실험 절차).
   * steps는 올바른 순서대로 3~8개, 짧은 명사구. 화면에서 섞어 보여 주고 순서대로 고르게 한다
   */
  drills?: { title: string; steps: string[] }[];
  /** 과제별 시험 시간(분): 공개문제에 과제마다 시간이 있을 때만. 화면의 '과제 시간 재기'에 쓴다 */
  timings?: { task: string; minutes: number }[];
  /** 내부 근거 기록: 어느 파일의 어느 부분을 봤는지 (화면에 보이지 않음) */
  basis: string;
};
