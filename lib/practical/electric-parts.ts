/**
 * 전기기능사 결선 연습: 전선 종류와 제어판 기구.
 * 핀 번호·내부 결선은 Q-Net 전기기능사 공개문제(2025-08-04)의 '기구의 내부 결선도 및 구성도'와 같은
 * 산업 표준 배치를 사실 정보로 사용한다. 그림은 PASSMATE가 새로 그린다.
 * 좌표 단위: 제어판 1단위 = 0.5 mm (400 mm 제어판 = 800단위).
 */

export type WireKind = "L1" | "L2" | "L3" | "PE" | "AUX";

export const WIRE_KINDS: { id: WireKind; label: string; size: string; color: string; stripe?: string; use: string }[] = [
  { id: "L1", label: "갈색", size: "2.5 mm²", color: "#8a5a2b", use: "주회로 L1" },
  { id: "L2", label: "흑색", size: "2.5 mm²", color: "#262a33", use: "주회로 L2" },
  { id: "L3", label: "회색", size: "2.5 mm²", color: "#8d939c", use: "주회로 L3" },
  { id: "PE", label: "녹색-황색", size: "2.5 mm²", color: "#e2c21b", stripe: "#2f9a4b", use: "보호도체(접지)" },
  { id: "AUX", label: "황색", size: "1.5 mm²", color: "#f2b705", use: "보조회로(제어)" },
];
export const wireKind = (id: WireKind) => WIRE_KINDS.find((kind) => kind.id === id)!;

/** 접점을 움직이는 원인 */
export type Driver = "coil" | "delay" | "flicker" | "trip" | "handle" | "level" | "fuse";
export type DeviceElement =
  | { kind: "contact"; a: string; b: string; no: boolean; by: Driver }
  | { kind: "bridge"; a: string; b: string }
  | { kind: "load"; a: string; b: string; role: "coil" | "power" };

/** dir: 전선이 빠져나가는 방향 (-1 위, 1 아래) */
export type PinDef = { id: string; x: number; y: number; dir: -1 | 1; note?: string };
export type DeviceTypeId = "mc12" | "eocr12" | "relay8" | "timer8" | "fr8" | "fls8" | "mccb" | "fuse2";
export type DeviceType = {
  id: DeviceTypeId;
  name: string;
  socket: string;
  w: number;
  h: number;
  pins: PinDef[];
  elements: DeviceElement[];
  /** 기구 내부 결선 요약 (화면 안내) */
  summary: string[];
};

const P12_TOP = ["1", "2", "3", "4", "5", "6"];
const P12_BOTTOM = ["7", "8", "9", "10", "11", "12"];
const P8_TOP = ["6", "5", "4", "3"];
const P8_BOTTOM = ["7", "8", "1", "2"];
const PITCH = 18;

function rows(top: string[], bottom: string[], w: number, h: number, notes: Record<string, string> = {}): PinDef[] {
  const x0 = (w - (top.length - 1) * PITCH) / 2;
  return [
    ...top.map((id, i) => ({ id, x: x0 + i * PITCH, y: 12, dir: -1 as const, note: notes[id] })),
    ...bottom.map((id, i) => ({ id, x: x0 + i * PITCH, y: h - 12, dir: 1 as const, note: notes[id] })),
  ];
}

const relayLike = (power: DeviceElement, rest: DeviceElement[]): DeviceElement[] => [power, ...rest];

export const DEVICE_TYPES: Record<DeviceTypeId, DeviceType> = {
  mc12: {
    id: "mc12", name: "전자접촉기", socket: "12P", w: 116, h: 118,
    pins: rows(P12_TOP, P12_BOTTOM, 116, 118, { "1": "L1", "2": "L2", "3": "L3", "4": "a1", "5": "b1", "6": "A1", "7": "U", "8": "V", "9": "W", "10": "a2", "11": "b2", "12": "A2" }),
    elements: [
      { kind: "contact", a: "1", b: "7", no: true, by: "coil" },
      { kind: "contact", a: "2", b: "8", no: true, by: "coil" },
      { kind: "contact", a: "3", b: "9", no: true, by: "coil" },
      { kind: "contact", a: "4", b: "10", no: true, by: "coil" },
      { kind: "contact", a: "5", b: "11", no: false, by: "coil" },
      { kind: "load", a: "6", b: "12", role: "coil" },
    ],
    summary: ["1-7, 2-8, 3-9 주접점 (L1·L2·L3 → U·V·W)", "4-10 보조 a접점", "5-11 보조 b접점", "6-12 코일 (A1-A2)"],
  },
  eocr12: {
    id: "eocr12", name: "EOCR", socket: "12P", w: 116, h: 118,
    pins: rows(P12_TOP, P12_BOTTOM, 116, 118, { "1": "L1", "2": "L2", "3": "L3", "4": "96", "5": "98", "6": "A1", "7": "U", "8": "V", "9": "W", "10": "95", "11": "97", "12": "A2" }),
    elements: [
      { kind: "bridge", a: "1", b: "7" },
      { kind: "bridge", a: "2", b: "8" },
      { kind: "bridge", a: "3", b: "9" },
      { kind: "contact", a: "10", b: "4", no: false, by: "trip" },
      { kind: "contact", a: "11", b: "5", no: true, by: "trip" },
      { kind: "bridge", a: "10", b: "11" },
      { kind: "load", a: "6", b: "12", role: "power" },
    ],
    summary: ["1-7, 2-8, 3-9 주회로 통과 (전류 감지)", "95(10)-96(4) b접점: 과전류 시 열림", "97(11)-98(5) a접점: 과전류 시 닫힘", "95(10)와 97(11)은 내부에서 연결", "6-12 전원 (A1-A2)"],
  },
  relay8: {
    id: "relay8", name: "릴레이", socket: "8P", w: 84, h: 112,
    pins: rows(P8_TOP, P8_BOTTOM, 84, 112),
    elements: relayLike({ kind: "load", a: "2", b: "7", role: "coil" }, [
      { kind: "contact", a: "1", b: "3", no: true, by: "coil" },
      { kind: "contact", a: "1", b: "4", no: false, by: "coil" },
      { kind: "contact", a: "8", b: "6", no: true, by: "coil" },
      { kind: "contact", a: "8", b: "5", no: false, by: "coil" },
    ]),
    summary: ["2-7 코일", "1-3 a접점, 1-4 b접점 (공통 1)", "8-6 a접점, 8-5 b접점 (공통 8)"],
  },
  timer8: {
    id: "timer8", name: "타이머", socket: "8P", w: 84, h: 112,
    pins: rows(P8_TOP, P8_BOTTOM, 84, 112),
    elements: relayLike({ kind: "load", a: "2", b: "7", role: "coil" }, [
      { kind: "contact", a: "1", b: "3", no: true, by: "coil" },
      { kind: "contact", a: "8", b: "6", no: true, by: "delay" },
      { kind: "contact", a: "8", b: "5", no: false, by: "delay" },
    ]),
    summary: ["2-7 코일 (전원)", "1-3 순시 a접점", "8-6 한시 a접점: 설정 시간 뒤 닫힘", "8-5 한시 b접점: 설정 시간 뒤 열림"],
  },
  fr8: {
    id: "fr8", name: "플리커릴레이", socket: "8P", w: 84, h: 112,
    pins: rows(P8_TOP, P8_BOTTOM, 84, 112),
    elements: relayLike({ kind: "load", a: "2", b: "7", role: "power" }, [
      { kind: "contact", a: "8", b: "6", no: true, by: "flicker" },
      { kind: "contact", a: "8", b: "5", no: false, by: "flicker" },
    ]),
    summary: ["2-7 전원", "8-6 a접점, 8-5 b접점: 설정 간격으로 번갈아 바뀜"],
  },
  fls8: {
    id: "fls8", name: "플로트리스 스위치", socket: "8P", w: 84, h: 112,
    pins: rows(P8_TOP, P8_BOTTOM, 84, 112, { "7": "E1", "8": "E2", "1": "E3" }),
    elements: [
      { kind: "load", a: "5", b: "6", role: "power" },
      { kind: "contact", a: "4", b: "3", no: true, by: "level" },
      { kind: "contact", a: "4", b: "2", no: false, by: "level" },
    ],
    summary: ["5-6 전원", "4-3 a접점, 4-2 b접점: 수위 감지 시 바뀜", "7·8·1 전극 E1·E2·E3"],
  },
  mccb: {
    id: "mccb", name: "배선용차단기", socket: "3P", w: 92, h: 118,
    pins: rows(["1", "3", "5"], ["2", "4", "6"], 92, 118, { "1": "L1", "3": "L2", "5": "L3", "2": "L1", "4": "L2", "6": "L3" }),
    elements: [
      { kind: "contact", a: "1", b: "2", no: true, by: "handle" },
      { kind: "contact", a: "3", b: "4", no: true, by: "handle" },
      { kind: "contact", a: "5", b: "6", no: true, by: "handle" },
    ],
    summary: ["위 1·3·5 전원 측(L1·L2·L3)", "아래 2·4·6 부하 측", "손잡이를 올리면 투입"],
  },
  fuse2: {
    id: "fuse2", name: "퓨즈홀더", socket: "2P", w: 64, h: 118,
    pins: rows(["1", "3"], ["2", "4"], 64, 118, { "1": "1차", "3": "1차", "2": "2차", "4": "2차" }),
    elements: [
      { kind: "contact", a: "1", b: "2", no: true, by: "fuse" },
      { kind: "contact", a: "3", b: "4", no: true, by: "fuse" },
    ],
    summary: ["1-2 퓨즈 1", "3-4 퓨즈 2", "위 1차 측은 주회로 전선, 아래 2차 측은 보조회로 전선"],
  },
};

/** 제어판 밖 기구 (컨트롤 박스·전동기·전극). 제어판에는 단자대 단자로만 들어온다 */
export type ExternalKind = "source" | "motor" | "pb-no" | "pb-nc" | "ss" | "lamp" | "buzzer" | "electrode";
export type ExternalDevice = { id: string; kind: ExternalKind; name: string; color?: string };

/** 단자대 단자가 이어지는 바깥 기구의 리드 */
export type TbLink = { dev: string; lead: string };
