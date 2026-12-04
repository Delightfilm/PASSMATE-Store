/**
 * 전기기능사 결선 연습 과제. PASSMATE가 시험과 같은 기구·규칙(전선 색, 단자대, 12P·8P 소켓)으로 새로 구성한 연습 회로다.
 * Q-Net 공개도면 18종을 옮긴 것이 아니다. 공개도면은 실기 탭의 Q-Net 링크로 안내한다.
 *
 * 정답 결선은 시퀀스도(ladder)와 주회로 목록에서 계산한다. 화면의 시퀀스도도 같은 데이터로 그린다.
 */
import type { DeviceTypeId, ExternalDevice, TbLink, WireKind } from "./electric-parts";

/** 단자 주소: "MC1.4"(기구.핀), "TB5.3"(단자대.번호) */
export type Ref = string;
export type Sym =
  | "no" | "nc" | "coil" | "power" | "lamp" | "buzzer" | "pb-no" | "pb-nc" | "ss-a" | "ss-m"
  | "delay-no" | "delay-nc" | "flicker-no" | "flicker-nc" | "trip-no" | "trip-nc" | "fls-no" | "fls-nc";
export type LadderEl = { sym: Sym; tag: string; a: Ref; b: Ref };
export type Par = { par: Series[] };
export type Series = (LadderEl | Par)[];
/** from·to: 이름 붙은 접속점. R0(퓨즈 2차 1), T(퓨즈 2차 2), R(EOCR b접점 뒤) 등 */
export type Rung = { from: string; to: string; body: Series };

export type PanelDevice = { id: string; type: DeviceTypeId; x: number; y: number };
export type PanelTb = { id: "TB5" | "TB6"; x: number; y: number; dir: -1 | 1; links: (TbLink | null)[] };
export type MainNet = { cls: WireKind; refs: Ref[] };
export type OuterTb = { id: string; name: string; labels: string[] };

export type Action =
  | { mccb: boolean } | { press: string } | { release: string } | { ss: "A" | "M" }
  | { overload: true } | { reset: true } | { level: boolean };
export type Expect = Record<string, boolean | "blink">;
export type ScenarioStep = { say: string; act?: Action[]; wait?: number; expect: Expect };

export type ElectricTask = {
  id: string;
  title: string;
  level: string;
  summary: string;
  devices: PanelDevice[];
  tbs: PanelTb[];
  externals: ExternalDevice[];
  outerTbs: OuterTb[];
  mainNets: MainNet[];
  nodes: Record<string, Ref[]>;
  ladder: Rung[];
  operation: { title: string; items: string[] }[];
  scenario: ScenarioStep[];
  timerSeconds: number;
  flickerSeconds: number;
};

/** 화면 좌표계 (제어판 400 mm를 800단위로 그림, 세로는 배선 통로를 남기고 줄임) */
export const BOARD = { w: 800, h: 700, mm: 400 } as const;

/* 제어판 기구 자리 (모든 과제 공통, 쓰지 않는 기구는 빠짐). 위 단자대 TB5 · 기구 2줄 · 아래 단자대 TB6 */
const AT = {
  F: { x: 62, y: 166 }, EOCR: { x: 166, y: 166 }, MCCB: { x: 324, y: 166 }, X: { x: 468, y: 169 }, FR: { x: 604, y: 169 },
  T: { x: 110, y: 404 }, FLS: { x: 250, y: 404 }, MC1: { x: 412, y: 400 }, MC2: { x: 584, y: 400 },
} as const;
const dev = (id: keyof typeof AT, type: DeviceTypeId): PanelDevice => ({ id, type, ...AT[id] });
const TB_SLOTS = 20;
const tb = (id: "TB5" | "TB6", links: Record<number, TbLink>): PanelTb => ({
  id, x: 200, y: id === "TB5" ? 44 : 612, dir: id === "TB5" ? 1 : -1,
  links: Array.from({ length: TB_SLOTS }, (_, i) => links[i + 1] ?? null),
});
const L = (devId: string, lead: string): TbLink => ({ dev: devId, lead });

const SRC: ExternalDevice = { id: "SRC", kind: "source", name: "전원 3상 3선식 220 V" };
const M1: ExternalDevice = { id: "M1", kind: "motor", name: "전동기 M1" };
const M2: ExternalDevice = { id: "M2", kind: "motor", name: "전동기 M2" };
const PB0: ExternalDevice = { id: "PB0", kind: "pb-nc", name: "누름버튼 PB0 (정지, 적색)", color: "#d93a3a" };
const PB1: ExternalDevice = { id: "PB1", kind: "pb-no", name: "누름버튼 PB1 (기동, 녹색)", color: "#2f9a4b" };
const SS: ExternalDevice = { id: "SS", kind: "ss", name: "셀렉터 스위치 SS (A 자동 · M 수동)" };
const RL: ExternalDevice = { id: "RL", kind: "lamp", name: "램프 RL (적색)", color: "#e5484d" };
const GL: ExternalDevice = { id: "GL", kind: "lamp", name: "램프 GL (녹색)", color: "#30a46c" };
const YL: ExternalDevice = { id: "YL", kind: "lamp", name: "램프 YL (황색)", color: "#f5b400" };
const BZ: ExternalDevice = { id: "BZ", kind: "buzzer", name: "부저 BZ" };
const EL: ExternalDevice = { id: "EL", kind: "electrode", name: "수조 전극 E1·E2·E3" };

const OUTER_POWER: OuterTb = { id: "TB1", name: "전원 단자대 (가로)", labels: ["L1", "L2", "L3", "PE"] };
const OUTER_M1: OuterTb = { id: "TB2", name: "전동기 M1 단자대 (가로)", labels: ["U", "V", "W", "PE"] };
const OUTER_M2: OuterTb = { id: "TB3", name: "전동기 M2 단자대 (가로)", labels: ["U", "V", "W", "PE"] };
const OUTER_FLS: OuterTb = { id: "TB4", name: "플로트리스 전극 단자대 (가로)", labels: ["E1", "E2", "E3"] };

/** 전원 → MCCB → EOCR(분기: 퓨즈 1차) 공통 주회로. 전원은 TB5 1~4번 */
function supplyNets(): MainNet[] {
  return [
    { cls: "L1", refs: ["TB5.1", "MCCB.1"] }, { cls: "L2", refs: ["TB5.2", "MCCB.3"] }, { cls: "L3", refs: ["TB5.3", "MCCB.5"] },
    { cls: "L1", refs: ["MCCB.2", "EOCR.1", "F.1"] }, { cls: "L2", refs: ["MCCB.4", "EOCR.2"] }, { cls: "L3", refs: ["MCCB.6", "EOCR.3", "F.3"] },
  ];
}
/** EOCR 출력 → 전자접촉기 주접점 → 전동기 단자 */
function motorNets(mcs: { mc: string; tbU: Ref; tbV: Ref; tbW: Ref }[]): MainNet[] {
  const phases: WireKind[] = ["L1", "L2", "L3"];
  const nets: MainNet[] = phases.map((cls, i) => ({ cls, refs: [`EOCR.${7 + i}`, ...mcs.map(({ mc }) => `${mc}.${1 + i}`)] }));
  for (const item of mcs) nets.push(
    { cls: "L1", refs: [`${item.mc}.7`, item.tbU] }, { cls: "L2", refs: [`${item.mc}.8`, item.tbV] }, { cls: "L3", refs: [`${item.mc}.9`, item.tbW] },
  );
  return nets;
}
const eocrRungs = (): Rung[] => [
  { from: "R0", to: "T", body: [{ sym: "power", tag: "EOCR", a: "EOCR.6", b: "EOCR.12" }] },
  { from: "R0", to: "R", body: [{ sym: "trip-nc", tag: "EOCR", a: "EOCR.10", b: "EOCR.4" }] },
];
const FUSE_NODES = { R0: ["F.2"], T: ["F.4"] };

export const ELECTRIC_TASKS: ElectricTask[] = [
  {
    id: "self-hold",
    title: "기동·정지 자기유지 회로",
    level: "기초",
    summary: "PB1로 기동하고 PB0로 정지하는 전동기 1대 회로. 자기유지, 운전·정지 표시, EOCR 경보를 연습해요.",
    devices: [dev("F", "fuse2"), dev("EOCR", "eocr12"), dev("MCCB", "mccb"), dev("MC1", "mc12")],
    tbs: [
      tb("TB5", { 1: L("SRC", "L1"), 2: L("SRC", "L2"), 3: L("SRC", "L3"), 4: L("SRC", "PE"), 5: L("PB0", "1"), 6: L("PB0", "2"), 7: L("PB1", "1"), 8: L("PB1", "2") }),
      tb("TB6", { 1: L("M1", "U"), 2: L("M1", "V"), 3: L("M1", "W"), 4: L("M1", "PE"), 5: L("RL", "1"), 6: L("RL", "2"), 7: L("GL", "1"), 8: L("GL", "2"), 9: L("YL", "1"), 10: L("YL", "2") }),
    ],
    externals: [SRC, M1, PB0, PB1, RL, GL, YL],
    outerTbs: [OUTER_POWER, OUTER_M1],
    mainNets: [...supplyNets(), ...motorNets([{ mc: "MC1", tbU: "TB6.1", tbV: "TB6.2", tbW: "TB6.3" }]), { cls: "PE", refs: ["TB5.4", "TB6.4"] }],
    nodes: FUSE_NODES,
    ladder: [
      ...eocrRungs(),
      { from: "R0", to: "T", body: [{ sym: "trip-no", tag: "EOCR", a: "EOCR.11", b: "EOCR.5" }, { sym: "lamp", tag: "YL", a: "TB6.9", b: "TB6.10" }] },
      { from: "R", to: "m", body: [{ sym: "pb-nc", tag: "PB0", a: "TB5.5", b: "TB5.6" }, { par: [[{ sym: "pb-no", tag: "PB1", a: "TB5.7", b: "TB5.8" }], [{ sym: "no", tag: "MC1", a: "MC1.4", b: "MC1.10" }]] }] },
      { from: "m", to: "T", body: [{ sym: "coil", tag: "MC1", a: "MC1.6", b: "MC1.12" }] },
      { from: "m", to: "T", body: [{ sym: "lamp", tag: "RL", a: "TB6.5", b: "TB6.6" }] },
      { from: "R", to: "T", body: [{ sym: "nc", tag: "MC1", a: "MC1.5", b: "MC1.11" }, { sym: "lamp", tag: "GL", a: "TB6.7", b: "TB6.8" }] },
    ],
    operation: [
      { title: "전원 투입", items: ["MCCB를 올리면 EOCR에 전원이 들어가고 정지 표시등 GL이 켜집니다"] },
      { title: "기동과 정지", items: ["PB1을 누르면 MC1이 여자되어 전동기 M1이 돌고 RL이 켜지며 GL이 꺼집니다", "PB1에서 손을 떼도 MC1 a접점으로 운전이 유지됩니다 (자기유지)", "PB0를 누르면 MC1이 풀려 M1이 멈추고 RL이 꺼지며 GL이 켜집니다"] },
      { title: "과부하", items: ["과전류로 EOCR이 동작하면 M1이 멈추고 YL이 켜집니다", "EOCR을 리셋하면 처음 상태로 돌아갑니다"] },
    ],
    scenario: [
      { say: "MCCB 투입", act: [{ mccb: true }], expect: { M1: false, RL: false, GL: true, YL: false } },
      { say: "PB1 누름", act: [{ press: "PB1" }], expect: { M1: true, RL: true, GL: false } },
      { say: "PB1 뗌 (자기유지)", act: [{ release: "PB1" }], expect: { M1: true, RL: true, GL: false } },
      { say: "PB0 누름", act: [{ press: "PB0" }], expect: { M1: false, RL: false, GL: true } },
      { say: "PB0 뗌", act: [{ release: "PB0" }], expect: { M1: false, GL: true } },
      { say: "다시 기동", act: [{ press: "PB1" }, { release: "PB1" }], expect: { M1: true, RL: true } },
      { say: "과부하 (EOCR 동작)", act: [{ overload: true }], expect: { M1: false, RL: false, YL: true } },
      { say: "EOCR 리셋", act: [{ reset: true }], expect: { M1: false, YL: false, GL: true } },
    ],
    timerSeconds: 3,
    flickerSeconds: 0.5,
  },
  {
    id: "sequential",
    title: "타이머 순차 기동과 플리커 경보",
    level: "중급",
    summary: "M1이 먼저 돌고 타이머 설정 시간 뒤 M2가 도는 회로. 과부하 때 부저와 황색 램프가 번갈아 울려요.",
    devices: [dev("F", "fuse2"), dev("EOCR", "eocr12"), dev("MCCB", "mccb"), dev("FR", "fr8"), dev("T", "timer8"), dev("MC1", "mc12"), dev("MC2", "mc12")],
    tbs: [
      tb("TB5", { 1: L("SRC", "L1"), 2: L("SRC", "L2"), 3: L("SRC", "L3"), 4: L("SRC", "PE"), 5: L("PB0", "1"), 6: L("PB0", "2"), 7: L("PB1", "1"), 8: L("PB1", "2"), 9: L("RL", "1"), 10: L("RL", "2"), 11: L("GL", "1"), 12: L("GL", "2"), 13: L("YL", "1"), 14: L("YL", "2"), 15: L("BZ", "1"), 16: L("BZ", "2") }),
      tb("TB6", { 1: L("M1", "U"), 2: L("M1", "V"), 3: L("M1", "W"), 4: L("M1", "PE"), 5: L("M2", "U"), 6: L("M2", "V"), 7: L("M2", "W"), 8: L("M2", "PE") }),
    ],
    externals: [SRC, M1, M2, PB0, PB1, RL, GL, YL, BZ],
    outerTbs: [OUTER_POWER, OUTER_M1, OUTER_M2],
    mainNets: [
      ...supplyNets(),
      ...motorNets([{ mc: "MC1", tbU: "TB6.1", tbV: "TB6.2", tbW: "TB6.3" }, { mc: "MC2", tbU: "TB6.5", tbV: "TB6.6", tbW: "TB6.7" }]),
      { cls: "PE", refs: ["TB5.4", "TB6.4", "TB6.8"] },
    ],
    nodes: FUSE_NODES,
    ladder: [
      ...eocrRungs(),
      { from: "R0", to: "al", body: [{ sym: "trip-no", tag: "EOCR", a: "EOCR.11", b: "EOCR.5" }] },
      { from: "al", to: "T", body: [{ sym: "power", tag: "FR", a: "FR.2", b: "FR.7" }] },
      { from: "al", to: "T", body: [{ sym: "flicker-no", tag: "FR", a: "FR.8", b: "FR.6" }, { sym: "buzzer", tag: "BZ", a: "TB5.15", b: "TB5.16" }] },
      { from: "al", to: "T", body: [{ sym: "flicker-nc", tag: "FR", a: "FR.8", b: "FR.5" }, { sym: "lamp", tag: "YL", a: "TB5.13", b: "TB5.14" }] },
      { from: "R", to: "m", body: [{ sym: "pb-nc", tag: "PB0", a: "TB5.5", b: "TB5.6" }, { par: [[{ sym: "pb-no", tag: "PB1", a: "TB5.7", b: "TB5.8" }], [{ sym: "no", tag: "MC1", a: "MC1.4", b: "MC1.10" }]] }] },
      { from: "m", to: "T", body: [{ sym: "coil", tag: "MC1", a: "MC1.6", b: "MC1.12" }] },
      { from: "m", to: "T", body: [{ sym: "lamp", tag: "RL", a: "TB5.9", b: "TB5.10" }] },
      { from: "m", to: "T", body: [{ sym: "coil", tag: "T", a: "T.2", b: "T.7" }] },
      { from: "m", to: "d", body: [{ sym: "delay-no", tag: "T", a: "T.8", b: "T.6" }] },
      { from: "d", to: "T", body: [{ sym: "coil", tag: "MC2", a: "MC2.6", b: "MC2.12" }] },
      { from: "d", to: "T", body: [{ sym: "lamp", tag: "GL", a: "TB5.11", b: "TB5.12" }] },
    ],
    operation: [
      { title: "순차 기동", items: ["PB1을 누르면 MC1과 타이머 T가 여자되어 M1이 돌고 RL이 켜집니다 (MC1 a접점으로 자기유지)", "T의 설정 시간이 지나면 한시 a접점이 닫혀 MC2가 여자되고 M2가 돌며 GL이 켜집니다"] },
      { title: "정지", items: ["PB0를 누르면 MC1·T·MC2가 모두 풀려 두 전동기가 멈춥니다"] },
      { title: "과부하 경보", items: ["EOCR이 동작하면 두 전동기가 멈추고 플리커릴레이 FR에 전원이 들어갑니다", "FR의 설정 간격으로 부저 BZ와 YL이 번갈아 동작합니다", "EOCR을 리셋하면 경보가 멈춥니다"] },
    ],
    scenario: [
      { say: "MCCB 투입", act: [{ mccb: true }], expect: { M1: false, M2: false, RL: false, GL: false, YL: false, BZ: false } },
      { say: "PB1 눌렀다 뗌", act: [{ press: "PB1" }, { release: "PB1" }], expect: { M1: true, RL: true, M2: false, GL: false } },
      { say: "타이머 설정 시간 경과", wait: 3.2, expect: { M1: true, M2: true, GL: true } },
      { say: "PB0 누름", act: [{ press: "PB0" }], expect: { M1: false, M2: false, RL: false, GL: false } },
      { say: "PB0 뗌 후 다시 기동", act: [{ release: "PB0" }, { press: "PB1" }, { release: "PB1" }], wait: 3.2, expect: { M1: true, M2: true } },
      { say: "과부하 (EOCR 동작)", act: [{ overload: true }], wait: 2, expect: { M1: false, M2: false, RL: false, YL: "blink", BZ: "blink" } },
      { say: "EOCR 리셋", act: [{ reset: true }], expect: { YL: false, BZ: false, M1: false } },
    ],
    timerSeconds: 3,
    flickerSeconds: 0.5,
  },
  {
    id: "auto-manual",
    title: "자동·수동 전환 배수 펌프",
    level: "응용",
    summary: "셀렉터 스위치로 자동(플로트리스 스위치 수위 감지)과 수동(누름버튼) 운전을 바꾸는 회로예요.",
    devices: [dev("F", "fuse2"), dev("EOCR", "eocr12"), dev("MCCB", "mccb"), dev("X", "relay8"), dev("FLS", "fls8"), dev("MC1", "mc12")],
    tbs: [
      tb("TB5", { 1: L("SRC", "L1"), 2: L("SRC", "L2"), 3: L("SRC", "L3"), 4: L("SRC", "PE"), 5: L("PB0", "1"), 6: L("PB0", "2"), 7: L("PB1", "1"), 8: L("PB1", "2"), 9: L("SS", "C"), 10: L("SS", "A"), 11: L("SS", "M"), 12: L("RL", "1"), 13: L("RL", "2"), 14: L("GL", "1"), 15: L("GL", "2"), 16: L("YL", "1"), 17: L("YL", "2"), 18: L("BZ", "1"), 19: L("BZ", "2") }),
      tb("TB6", { 1: L("M1", "U"), 2: L("M1", "V"), 3: L("M1", "W"), 4: L("M1", "PE"), 5: L("EL", "E1"), 6: L("EL", "E2"), 7: L("EL", "E3") }),
    ],
    externals: [SRC, M1, PB0, PB1, SS, RL, GL, YL, BZ, EL],
    outerTbs: [OUTER_POWER, OUTER_M1, OUTER_FLS],
    mainNets: [
      ...supplyNets(), ...motorNets([{ mc: "MC1", tbU: "TB6.1", tbV: "TB6.2", tbW: "TB6.3" }]),
      { cls: "PE", refs: ["TB5.4", "TB6.4"] },
      { cls: "AUX", refs: ["FLS.7", "TB6.5"] }, { cls: "AUX", refs: ["FLS.8", "TB6.6"] }, { cls: "AUX", refs: ["FLS.1", "TB6.7"] },
    ],
    nodes: FUSE_NODES,
    ladder: [
      ...eocrRungs(),
      { from: "R0", to: "al", body: [{ sym: "trip-no", tag: "EOCR", a: "EOCR.11", b: "EOCR.5" }] },
      { from: "al", to: "T", body: [{ sym: "lamp", tag: "YL", a: "TB5.16", b: "TB5.17" }] },
      { from: "al", to: "T", body: [{ sym: "buzzer", tag: "BZ", a: "TB5.18", b: "TB5.19" }] },
      { from: "R", to: "sa", body: [{ sym: "ss-a", tag: "SS", a: "TB5.9", b: "TB5.10" }] },
      { from: "sa", to: "T", body: [{ sym: "power", tag: "FLS", a: "FLS.5", b: "FLS.6" }] },
      { from: "sa", to: "T", body: [{ sym: "fls-no", tag: "FLS", a: "FLS.4", b: "FLS.3" }, { sym: "coil", tag: "X", a: "X.2", b: "X.7" }] },
      { from: "R", to: "m", body: [{ sym: "ss-m", tag: "SS", a: "TB5.9", b: "TB5.11" }, { sym: "pb-nc", tag: "PB0", a: "TB5.5", b: "TB5.6" }, { par: [[{ sym: "pb-no", tag: "PB1", a: "TB5.7", b: "TB5.8" }], [{ sym: "no", tag: "MC1", a: "MC1.4", b: "MC1.10" }]] }] },
      { from: "R", to: "m", body: [{ sym: "no", tag: "X", a: "X.1", b: "X.3" }] },
      { from: "m", to: "T", body: [{ sym: "coil", tag: "MC1", a: "MC1.6", b: "MC1.12" }] },
      { from: "m", to: "T", body: [{ sym: "lamp", tag: "RL", a: "TB5.12", b: "TB5.13" }] },
      { from: "R", to: "T", body: [{ sym: "nc", tag: "MC1", a: "MC1.5", b: "MC1.11" }, { sym: "lamp", tag: "GL", a: "TB5.14", b: "TB5.15" }] },
    ],
    operation: [
      { title: "수동 운전 (SS를 M에)", items: ["PB1을 누르면 MC1이 여자되어 펌프 M1이 돌고 RL이 켜지며 GL이 꺼집니다 (MC1 a접점 자기유지)", "PB0를 누르거나 SS를 A로 돌리면 수동 운전이 멈춥니다"] },
      { title: "자동 운전 (SS를 A에)", items: ["플로트리스 스위치 FLS에 전원이 들어가고, 전극이 수위를 감지하면 릴레이 X가 여자됩니다", "X a접점으로 MC1이 여자되어 M1이 돌고, 수위 감지가 풀리면 멈춥니다"] },
      { title: "과부하", items: ["EOCR이 동작하면 M1이 멈추고 YL과 부저 BZ가 동작합니다", "EOCR을 리셋하면 경보가 멈춥니다"] },
    ],
    scenario: [
      { say: "MCCB 투입, SS 수동(M)", act: [{ mccb: true }, { ss: "M" }], expect: { M1: false, GL: true, RL: false } },
      { say: "PB1 눌렀다 뗌", act: [{ press: "PB1" }, { release: "PB1" }], expect: { M1: true, RL: true, GL: false } },
      { say: "PB0 눌렀다 뗌", act: [{ press: "PB0" }, { release: "PB0" }], expect: { M1: false, GL: true } },
      { say: "SS 자동(A), 수위 낮음", act: [{ ss: "A" }, { level: false }], expect: { M1: false } },
      { say: "수위 감지", act: [{ level: true }], expect: { M1: true, RL: true, GL: false } },
      { say: "수위 감지 해제", act: [{ level: false }], expect: { M1: false, GL: true } },
      { say: "수위 감지 중 과부하", act: [{ level: true }, { overload: true }], expect: { M1: false, YL: true, BZ: true } },
      { say: "EOCR 리셋", act: [{ reset: true }], expect: { YL: false, BZ: false, M1: true } },
    ],
    timerSeconds: 3,
    flickerSeconds: 0.5,
  },
];

/** 시퀀스도 기호를 그리는 순서(줄 → 왼쪽부터 → 병렬은 위 가지부터)대로 나열한다. 화면과 핀 번호 문제가 같은 순서를 쓴다 */
export function ladderElements(task: ElectricTask): { el: LadderEl; rung: Rung }[] {
  const out: { el: LadderEl; rung: Rung }[] = [];
  const walk = (series: Series, rung: Rung) => { for (const item of series) { if ("par" in item) item.par.forEach((branch) => walk(branch, rung)); else out.push({ el: item, rung }); } };
  for (const rung of task.ladder) walk(rung.body, rung);
  return out;
}

/** 결선 연습 화면 주소 (개인 연습 화면이라 noindex) */
export function electricWiringHref(slug: string, query: { task?: string; mode?: "practice" | "exam" } = {}) {
  const params = new URLSearchParams(Object.entries(query).filter((entry): entry is [string, string] => Boolean(entry[1])));
  const qs = params.toString();
  return `/cbt/${encodeURIComponent(slug)}/practical/wiring/${qs ? `?${qs}` : ""}`;
}

export function findElectricTask(id: string | undefined) {
  return ELECTRIC_TASKS.find((task) => task.id === id) ?? ELECTRIC_TASKS[0];
}
