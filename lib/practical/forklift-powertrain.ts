/**
 * 지게차 동력 계통 물리 모델 (엔진식 + 토크컨버터 1단 자동변속 가정). 화면과 분리된 순수 함수.
 *
 *  엔진:   J·dω/dt = 엔진 토크(거버너·최대 토크 곡선) − 마찰 − 토크컨버터 펌프 토크 − 유압 펌프 토크
 *  컨버터: 펌프 토크 = (ω/K)²·(1−속도비²),  터빈 토크 = 토크비(2.4→1) × 펌프 토크
 *  차량:   m·dv/dt = 구동력(터빈 토크 × 감속비 ÷ 바퀴 반지름, 타이어 마찰 한계) − 구름 저항 − 제동력
 *  유압:   리프트 상승·틸트 속도 = 펌프 유량(회전수에 비례) × 밸브 열림, 하강은 자중
 *
 * 2.5톤급 엔진식 지게차의 일반적인 범위를 단순화한 연습용 가정값이다. 특정 제조사 사양이 아니다.
 */
const G = 9.81;
const RPM = 60 / (2 * Math.PI); // rad/s → rpm

export const ENGINE = {
  idle: 750, max: 2600, // rpm (가속 페달 0 → 공회전, 끝까지 → 최고 회전수를 목표로 거버너가 제어)
  inertia: 0.35, // 엔진 + 컨버터 펌프 관성, kg·m²
  torqueMax: 130, // 최대 토크, N·m (1,000~2,400rpm 구간)
  governorGain: 3, // 목표 회전수와 차이 1rad/s당 토크, N·m
  frictionBase: 8, frictionPerRad: 0.02, // 엔진 마찰 토크 = 8 + 0.02ω
};
export const DRIVE = {
  mass: 3900, // 차량 질량, kg
  ratioPerRadius: 85, // (변속기 × 종감속비) ÷ 바퀴 반지름, 1/m
  efficiency: 0.85,
  converterK: 20, // 토크컨버터 용량 계수 K, (rad/s)/√(N·m)
  stallRatio: 2.4, // 실속점 토크 증대비
  rollingCoef: 0.02, // 구름 저항 계수 (아스팔트)
  driveAxleShare: 0.45, // 빈 차일 때 앞(구동)축이 받는 무게 비율
  grip: 0.7, // 타이어 마찰 계수
  brakeDecel: 0.5 * G, // 브레이크를 끝까지 밟았을 때 감속도, m/s²
  inchClutchEnd: 0.6, // 인칭 페달 0~60%: 클러치가 점점 끊김, 60~100%: 브레이크가 걸림
};
export const HYDRAULIC = {
  liftMax: 0.5, // 최고 회전수·밸브 끝까지에서 상승 속도, m/s
  lowerMax: 0.42, // 하강 속도(자중), m/s
  tiltMaxDeg: 7, // 최고 회전수에서 틸트 속도, °/s
  liftMass: 220, // 캐리지 + 포크, kg (화물은 실었을 때 더함)
  valveLoss: 4, // 밸브를 열었을 때 손실 토크, N·m
  efficiency: 0.75,
};

export type Lever = -1 | 0 | 1;
export type PedalInput = { accel: number; brake: number; inching: number; lever: Lever };
export type PowerResult = { rpm: number; v: number; clutch: number; speedRatio: number; driveAcc: number; engineTorque: number; pumpTorque: number };

const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));

/** 인칭 페달 앞부분은 클러치(구동 연결 정도), 뒷부분은 브레이크 */
export function inchingSplit(inching: number) {
  const i = clamp(inching, 0, 1);
  return { clutch: 1 - clamp(i / DRIVE.inchClutchEnd, 0, 1), brake: clamp((i - DRIVE.inchClutchEnd) / (1 - DRIVE.inchClutchEnd), 0, 1) };
}

export const rpmTarget = (accel: number) => ENGINE.idle + clamp(accel, 0, 1) * (ENGINE.max - ENGINE.idle);

/** 회전수별 최대 토크 (저속·고속에서 줄어든다) */
export function torqueCurve(rpm: number) {
  if (rpm < 1000) return ENGINE.torqueMax * (0.75 + 0.25 * clamp((rpm - 600) / 400, 0, 1));
  if (rpm > 2400) return ENGINE.torqueMax * (1 - 0.4 * clamp((rpm - 2400) / 600, 0, 1));
  return ENGINE.torqueMax;
}

/** 토크컨버터: 속도비(터빈/엔진) 0이면 토크비 최대, 1에 가까울수록 전달 토크 0, 1을 넘으면 엔진 브레이크 */
export function converter(speedRatio: number) {
  if (speedRatio < 0) return { torqueRatio: DRIVE.stallRatio, capacity: 1 }; // 레버와 반대로 굴러가는 중
  if (speedRatio < 1) return { torqueRatio: DRIVE.stallRatio - (DRIVE.stallRatio - 1) * speedRatio, capacity: 1 - speedRatio * speedRatio };
  return { torqueRatio: 1, capacity: -Math.min(0.6, 0.6 * (speedRatio - 1)) };
}

/** 리프트 상승 속도(m/s): 펌프 유량(회전수) × 밸브 열림. 하강은 자중이라 회전수와 무관 */
export function liftSpeed(rpm: number, lever: number) {
  if (lever > 0) return lever * HYDRAULIC.liftMax * clamp(rpm / ENGINE.max, 0, 1.05);
  return lever * HYDRAULIC.lowerMax;
}
/** 틸트 속도(rad/s): 양방향 모두 펌프 유량에 비례 */
export function tiltSpeed(rpm: number, lever: number) {
  return lever * ((HYDRAULIC.tiltMaxDeg * Math.PI) / 180) * clamp(rpm / ENGINE.max, 0, 1.05);
}

/**
 * 한 단계 진행.
 * lift: 리프트 밸브 열림(-1~1, 올림 +), loadKg: 포크에 실린 화물, parked: 주차 상태(출발 신호 전)
 */
export function stepPowertrain(state: { rpm: number; v: number }, pedals: PedalInput, lift: number, parked: boolean, dt: number, loadKg = 0): PowerResult {
  const omega = Math.max(1, state.rpm / RPM);
  const inch = inchingSplit(pedals.inching);
  const clutch = pedals.lever === 0 ? 0 : inch.clutch;

  // 토크컨버터
  const turbineOmega = state.v * pedals.lever * DRIVE.ratioPerRadius; // 바퀴 쪽에서 본 터빈 각속도
  const speedRatio = pedals.lever === 0 ? 0 : turbineOmega / omega;
  const tc = converter(speedRatio);
  const pumpTorque = clutch * (omega / DRIVE.converterK) ** 2 * tc.capacity;
  const turbineTorque = tc.torqueRatio * pumpTorque;

  // 차량: 구동력(타이어 마찰 한계) − 구름 저항 − 제동
  const mass = DRIVE.mass + loadKg;
  const tractionLimit = DRIVE.grip * DRIVE.driveAxleShare * mass * G;
  const driveForce = clamp(pedals.lever * turbineTorque * DRIVE.ratioPerRadius * DRIVE.efficiency, -tractionLimit, tractionLimit);
  const driveAcc = driveForce / mass;
  const resist = DRIVE.rollingCoef * G + (clamp(pedals.brake, 0, 1) + inch.brake) * DRIVE.brakeDecel + (parked ? 20 : 0);
  let v = state.v + driveAcc * dt;
  const dec = resist * dt;
  if (Math.abs(v) <= dec) v = Math.abs(driveAcc) > resist ? Math.sign(driveAcc) * (Math.abs(driveAcc) - resist) * dt : 0; // 정지 마찰
  else v -= Math.sign(v) * dec;

  // 유압 펌프 토크: 들어 올리는 일률 ÷ 회전수 (+ 밸브 손실)
  const liftOpen = clamp(lift, 0, 1);
  const liftPower = liftOpen * (HYDRAULIC.liftMass + loadKg) * G * liftSpeed(state.rpm, 1);
  const hydraulicTorque = liftOpen > 0 ? liftPower / (omega * HYDRAULIC.efficiency) + HYDRAULIC.valveLoss * liftOpen : 0;

  // 엔진: 거버너가 목표 회전수를 향해 토크를 내되 최대 토크 곡선을 넘지 못한다
  const target = rpmTarget(pedals.accel) / RPM;
  const engineTorque = clamp(ENGINE.governorGain * (target - omega), -5, torqueCurve(state.rpm));
  const friction = ENGINE.frictionBase + ENGINE.frictionPerRad * omega;
  // 엔진 브레이크(속도비 > 1)일 때 펌프 토크는 음수 → 바퀴가 엔진을 돌린다
  const net = engineTorque - friction - pumpTorque - hydraulicTorque;
  const nextOmega = Math.max(40, omega + (net / ENGINE.inertia) * dt);
  return { rpm: nextOmega * RPM, v, clutch, speedRatio, driveAcc, engineTorque, pumpTorque };
}
