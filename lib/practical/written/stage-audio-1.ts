import type { WrittenSet } from "../written-types";

/**
 * 무대음향 1급 실기 연습 (과목: 무대음향 Ⅰ·Ⅱ·Ⅲ, 100점 만점)
 * 근거: 국립극장 2026년도 출제기준표(실기) 무대음향 6개 대분류, 2026 공지 장비,
 *       passmate-store-pdf/_production/jobs/official-stage-audio-1/draft 원고(사실 검수 완료본)와 2급 원고의 기초 단원.
 * 응시 후기로 알려진 1급 형태(공연장 도면·매뉴얼을 주고 시스템을 설계하는 지필: 블록다이어그램, LCR·프런트필·서브 배치와
 * 커버리지, 지연 정렬 계산, 앰프 부하, 긴 디지털 링크, 전원·안전 대책, 카디오이드 서브 배열, 원격 제어)를 따랐다.
 * 제조사 메뉴·제품 사양은 쓰지 않는다. 소리는 브라우저 합성음이다.
 */

/** 공연장 단면: 무대·프로시니엄·메인 스피커·경사 객석·발코니. F·U는 기준 좌석 */
const floorY = (x: number) => 330 - (68 * (x - 210)) / 415;
const seats = [250, 290, 330, 370, 410, 450, 490, 530, 570, 605]
  .map((x) => `<rect x="${x - 8}" y="${(floorY(x) - 16).toFixed(1)}" width="16" height="14" rx="4"/>`).join("");
const balconySeats = [470, 510, 550, 590]
  .map((x) => { const top = 150 - (40 * (x - 430)) / 195; return `<rect x="${x - 8}" y="${(top - 15).toFixed(1)}" width="16" height="13" rx="4"/>`; }).join("");
const SCENE_VENUE = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400" font-family="Malgun Gothic, Noto Sans KR, sans-serif">
<rect width="640" height="400" fill="#ffffff"/>
<polyline points="216,40 625,40 625,262" fill="none" stroke="#94a3b8" stroke-width="2"/>
<rect x="15" y="255" width="195" height="135" fill="#e2e8f0" stroke="#94a3b8" stroke-width="2"/>
<text x="110" y="300" font-size="18" fill="#1e3a5f" text-anchor="middle">무대</text>
<rect x="200" y="30" width="16" height="112" fill="#94a3b8"/>
<text x="150" y="70" font-size="13" fill="#334155" text-anchor="middle">프로시니엄</text>
<polygon points="222,104 252,96 252,150 222,142" fill="#1e3a5f"/>
<text x="268" y="92" font-size="15" fill="#1e3a5f">메인</text>
<polygon points="210,330 625,262 625,390 210,390" fill="#f1f5f9" stroke="#94a3b8" stroke-width="2"/>
<g fill="#dbeafe" stroke="#2563eb" stroke-width="1.5">${seats}${balconySeats}</g>
<polygon points="430,150 625,110 625,135 430,172" fill="#94a3b8" stroke="#1e3a5f" stroke-width="2"/>
<text x="560" y="88" font-size="15" fill="#1e3a5f" text-anchor="middle">발코니</text>
<text x="330" y="372" font-size="16" fill="#1e3a5f" text-anchor="middle">객석</text>
<g font-size="15" font-weight="700" fill="#b45309" text-anchor="middle">
<circle cx="250" cy="${(floorY(250) - 26).toFixed(1)}" r="4" fill="#f59e0b"/><text x="250" y="${(floorY(250) - 34).toFixed(1)}">F</text>
<circle cx="570" cy="${(floorY(570) - 26).toFixed(1)}" r="4" fill="#f59e0b"/><text x="570" y="${(floorY(570) - 34).toFixed(1)}">U</text>
</g>
</svg>`;

export const stageAudio1Set: WrittenSet = {
  slug: "무대음향-1급",
  subject: "무대음향 Ⅰ·Ⅱ·Ⅲ",
  timeLimitSeconds: 7200,
  items: [
    {
      id: "sa1-01", area: "시스템 디자인", points: 12,
      prompt: "약 900석 프로시니엄 극장의 뮤지컬 음향 시스템을 설계합니다. 입력: 무선 헤드셋 16, 오케스트라 피트 마이크 24, 노트북 재생 스테레오. 출력: L·C·R 메인, 서브우퍼, 프런트필, 언더발코니 딜레이, 무대 모니터 4, 인이어 2(스테레오), 로비, 멀티트랙 녹음. 장비: 디지털 믹싱 콘솔, 무대·피트 스테이지박스, 네트워크 스위치, 노트북, 오디오 인터페이스, 파워드 스피커. 블록다이어그램에 담을 신호 흐름을 입력→전송→처리·출력→녹음→원격 제어→전원 순서로 서술하세요.",
      blanks: [
        { kind: "self", label: "블록다이어그램 설명", model: "① 입력: 무선 수신기 16ch와 무대 쪽 입력은 무대 스테이지박스, 피트 마이크 24ch는 피트 스테이지박스에 받는다. 재생 노트북은 오디오 인터페이스를 거쳐 콘솔(또는 네트워크)로 보낸다. ② 전송: 콘솔·스테이지박스·인터페이스를 주(primary) 스위치와 보조(secondary) 스위치에 각각 연결해 서로 분리된 두 네트워크로 이중화하고, 클록 기준 장비를 하나로 정한다. ③ 처리·출력: 메인 L·C·R과 서브 버스, 매트릭스로 프런트필·언더발코니 딜레이·로비 출력을 따로 만들고(구역별 지연·EQ), AUX로 무대 모니터 4와 스테레오 인이어 2를 프리 페이더로 보낸다. 출력은 스테이지박스 출력에서 각 파워드 스피커로 보낸다. ④ 녹음: 네트워크에서 녹음용 노트북으로 원 입력(프리 지점)을 멀티트랙으로, 메인 믹스를 2트랙으로 따로 기록한다. ⑤ 원격 제어: 콘솔·스피커 처리 장비의 제어 포트를 같은 제어 네트워크에 두고 무선 접속점으로 태블릿·노트북 원격 조작, 접속 권한 관리, 유선 예비 제어를 둔다. ⑥ 전원: 콘솔·스테이지박스·스위치는 무정전전원장치(UPS)로 보호하고 보호접지를 유지하며 입출력표·패치 기록을 함께 남긴다." },
      ],
      explanation: "채점 요소는 입력 위치(무대·피트·재생), 주·보조로 분리한 네트워크와 클록 기준, 메인·서브·필·딜레이·로비를 나누는 버스·매트릭스, 프리 페이더 모니터·인이어, 녹음 분기점, 원격 제어 경로와 예비, 전원 보호예요. 물리 단자 번호와 콘솔 채널·버스 이름을 구별해 적고, 한 경로가 바뀌면 메인·모니터·녹음이 동시에 영향을 받는지 표시하면 좋아요.",
      basis: "official-stage-audio-1 CORE 1-40(그룹·AUX·매트릭스 목적별 분배), 1-45(primary/secondary 별도 두 네트워크·클록), 1-49(녹음 분기점·멀티트랙), 1-50(시스템/패치 문서 입력→채널→버스→출력), 1-55(보호접지 유지); UPS는 일반 운용 관행(원고 미수록)",
    },
    {
      id: "sa1-02", area: "시스템 디자인", points: 6,
      prompt: "공연장 단면도입니다. 메인 스피커만으로는 부족한 두 구역을 보완하려고 합니다. 프런트필과 언더발코니 딜레이 스피커를 둘 알맞은 곳 2군데를 표시하고, 언더발코니 딜레이의 목적을 고르세요.",
      scene: { svg: SCENE_VENUE, alt: "왼쪽에 무대와 프로시니엄, 그 위쪽에 메인 스피커가 매달려 있고, 오른쪽으로 올라가는 경사 객석과 뒤쪽 위에 발코니가 있다. 앞줄 좌석에 F, 발코니 아래 좌석에 U 표시가 있다", caption: "장면: 공연장 단면" },
      blanks: [
        { kind: "spot", label: "스피커 위치 2곳", count: 2, spots: [
          { id: "ff", name: "무대 앞 끝(프런트필)", x: 214, y: 262, r: 34 },
          { id: "ub", name: "발코니 아래 앞쪽(언더발코니 딜레이)", x: 455, y: 194, r: 32 },
        ] },
        { kind: "choice", label: "언더발코니 딜레이의 목적", options: ["발코니에 가려 메인이 부족한 구역의 직접음·명료도 보완", "객석 전체의 음량을 키움", "무대 모니터를 대신함"], answer: [0] },
      ],
      explanation: "메인은 높이 매달려 무대 바로 앞줄(F)에는 덜 닿으므로 무대 앞 끝에 작은 프런트필을 둬 앞줄을 보완해요. 발코니 밑(U)은 발코니가 메인을 가려 직접음이 약하고 잔향 비중이 커지므로 발코니 아래 앞쪽에 딜레이 스피커를 두고 메인 도착 시간에 맞춰 지연을 줘요. 필은 부족한 구역에 필요한 만큼만 쓰고, 과한 겹침이 생기지 않는지 여러 좌석에서 확인해요.",
      basis: "official-stage-audio-1 CORE 1-34(프런트필=앞줄 보완, 딜레이=먼 구역·가려진 구역 직접음 비율 보완, 과도한 겹침 확인), official-stage-audio-2 CORE 1-46",
    },
    {
      id: "sa1-03", area: "스피커·정렬", points: 8, showWork: true,
      prompt: "단면도의 기준 좌석에서 잰 거리입니다(음속 343 m/s). 좌석 F: 메인까지 10.29 m, 프런트필까지 1.715 m. 좌석 U: 메인까지 27.44 m, 언더발코니 딜레이까지 3.43 m. 딜레이 스피커 경로에는 메인 경로보다 1.0 ms 큰 처리 지연이 있고, 프런트필 경로의 처리 지연은 메인과 같습니다. 각 스피커에 넣을 출력 지연을 구하세요(도착 시간을 일치시키는 계산).",
      blanks: [
        { kind: "number", label: "프런트필 지연", answer: 25, abs: 0.1, unit: "ms" },
        { kind: "number", label: "언더발코니 딜레이 지연", answer: 69, abs: 0.1, unit: "ms" },
      ],
      explanation: "F: 메인 10.29 ÷ 343 = 30.0 ms, 필 1.715 ÷ 343 = 5.0 ms → 25.0 ms. U: 메인 27.44 ÷ 343 = 80.0 ms, 딜레이 3.43 ÷ 343 = 10.0 ms이고, 그 경로에 이미 1.0 ms가 더 있으므로 80 − 10 − 1 = 69.0 ms예요. 이른 경로에 지연을 더하는 것이 원칙이고, 계산 뒤에는 측정·청취로 합성 결과와 방향감을 확인해요.",
      basis: "official-stage-audio-1 CORE 1-34(t=거리/음속+처리지연, 예제 100/10 ms→90 ms, 추가 처리 5 ms→85 ms), 1-48(이른 경로에 지연 추가)",
    },
    {
      id: "sa1-04", area: "시스템 디자인", points: 6, showWork: true,
      prompt: "무대 앞 끝에 놓을 프런트필의 수평 지향각(−6 dB 기준)은 90°이고, 앞줄 좌석 면까지의 정면 거리는 3.0 m입니다. 대칭 평면 모델로 계산하세요.",
      blanks: [
        { kind: "number", label: "앞줄 면에서 한 대가 덮는 폭", answer: 6, abs: 0.05, unit: "m" },
        { kind: "number", label: "앞줄 폭 18 m를 −6 dB 경계끼리 맞닿게 나눌 때 필요한 대수", answer: 3, abs: 0, unit: "대" },
        { kind: "choice", label: "지향각 경계 밖은", options: ["정면보다 6 dB 이상 작을 뿐 소리가 끊기는 것은 아니다", "소리가 전혀 나오지 않는다"], answer: [0] },
      ],
      explanation: "W = 2r·tan(θ/2) = 2 × 3.0 × tan45° = 6.0 m이고, 18 ÷ 6 = 3대예요. 지향각은 정한 감쇠 경계일 뿐이라 바깥에서도 소리가 나고, 저음에서는 패턴이 넓어져 이웃 필과 겹쳐요. 실제 배치는 높이·기울기와 주파수별 응답을 보고 겹침 구역을 여러 위치에서 측정해 확인해요.",
      basis: "official-stage-audio-1 CORE 1-33(W=2r·tan(θ/2), 10 m·90°→20 m, 경계 밖 소리 끊김 아님), official-stage-audio-2 CORE 1-46(지향각 −6 dB 기준)",
    },
    {
      id: "sa1-05", area: "스피커·정렬", points: 8, showWork: true,
      prompt: "앰프 한 채널이 4 Ω 부하에서 500 W(정현파 연속)를 냅니다. 공칭 8 Ω, 감도 96 dB SPL(1 W/1 m) 스피커 2대를 이 채널에 병렬로 연결합니다(순저항 모델).",
      blanks: [
        { kind: "number", label: "최대 출력 때 앰프 출력 전압", answer: 44.72, abs: 0.05, unit: "Vrms" },
        { kind: "number", label: "스피커 1대의 입력 전력", answer: 250, abs: 0.5, unit: "W" },
        { kind: "number", label: "스피커 1대의 이상적 1 m 음압레벨", answer: 119.98, abs: 0.1, unit: "dB SPL" },
      ],
      explanation: "두 대 병렬은 8 ÷ 2 = 4 Ω이라 V = √(500 × 4) ≈ 44.72 V, 각 스피커 P = 44.72² ÷ 8 = 250 W예요. 감도에 10 log 250 ≈ 23.98 dB를 더하면 약 120.0 dB SPL이에요. 이 값은 열 압축·변위·리미터를 뺀 이상적 추정이라 실제 최대 SPL 보증이 아니고, 스피커 허용 입력과 최소 임피던스, 앰프 허용 부하를 제조사 자료로 확인해요.",
      basis: "official-stage-audio-1 CORE 1-20(동일 저항 병렬 R/n), 1-21(V=√(PR), 8 Ω 50 W→20 V), 1-31(감도+10logP 이상적 추정, 실제 최대 보증 아님)",
    },
    {
      id: "sa1-06", area: "스피커·정렬", points: 8, showWork: true,
      prompt: "무대 쪽으로 가는 저음을 줄이려고 서브우퍼 2대를 모두 객석을 향하게 앞뒤 일렬로 1.0 m 간격으로 놓습니다(이상적 점음원·같은 레벨, 음속 343 m/s). 뒤쪽 서브에 지연과 극성 반전을 넣어 무대 쪽에서 상쇄시키려 합니다.",
      blanks: [
        { kind: "number", label: "뒤쪽 서브의 지연", answer: 2.915, abs: 0.02, unit: "ms" },
        { kind: "choice", label: "뒤쪽 서브의 극성", options: ["반전", "그대로"], answer: [0] },
        { kind: "number", label: "객석 쪽에서 두 소리가 같은 위상으로 더해지는 가장 낮은 주파수", answer: 85.75, abs: 0.5, unit: "Hz" },
      ],
      explanation: "무대 쪽에서는 뒤쪽 서브 소리가 1.0 ÷ 343 ≈ 2.92 ms 먼저 도착하므로 그만큼 지연하면 두 소리가 동시에 오고, 극성을 반전해 상쇄돼요. 객석 쪽에서는 뒤 서브가 경로로 2.92 ms, 지연으로 2.92 ms 늦어 5.83 ms 차이에 극성 반전이 겹쳐, 반주기가 5.83 ms인 f = c/(4d) ≈ 85.75 Hz에서 같은 위상이 돼요. 더 낮은 주파수에서는 앞쪽 합도 줄어들어 뒤쪽 감소와 앞쪽 출력을 함께 따져야 해요. 이 간격은 계산 예이고 실제 배열은 제품 자료와 측정으로 정해요.",
      basis: "official-stage-audio-2 CORE 1-47(카디오이드형 배열=여러 경로의 간격·위상·레벨·처리, 86 Hz 파장 4 m·1/4=1 m는 시공 지시 아님, 뒤쪽 감소와 앞쪽 출력 함께 확인), official-stage-audio-1 CORE 1-34(서브 배열 위치·극성·지연); 계산은 점음원 경로차·극성 반전 합성 물리",
    },
    {
      id: "sa1-07", area: "시스템 디자인", points: 7, showWork: true,
      prompt: "콘솔(객석 뒤 조정실)과 무대 스테이지박스 사이 케이블 경로가 160 m이고, 96 kHz·24비트 64채널을 보내려 합니다.",
      blanks: [
        { kind: "number", label: "오디오 원시 데이터량(payload)", answer: 147.456, abs: 0.01, unit: "Mbit/s" },
        { kind: "choice", label: "100 Mbit/s 링크로 충분한가", options: ["부족하다", "충분하다"], answer: [0] },
        { kind: "choice", label: "160 m 구간의 설계", options: ["광 링크로 연결하거나 중간 스위치로 구리 구간을 100 m 이내로 나눔", "구리 이더넷 케이블 한 가닥으로 160 m 직결", "같은 케이블 경로에 주·보조 링크를 한 다발로 묶어 이중화 완료"], answer: [0] },
      ],
      explanation: "96000 × 24 × 64 = 147,456,000 bit/s ≈ 147.46 Mbit/s로, 패킷·클록·제어를 더하기 전부터 100 Mbit/s를 넘어 기가비트 링크가 필요해요. 구리 트위스트페어 이더넷은 한 링크를 최대 100 m로 규정하므로 160 m는 광 링크나 중간 스위치로 나눠요. 주·보조 링크는 서로 다른 경로로 깔아야 한 곳의 손상에 함께 끊기지 않아요.",
      basis: "official-stage-audio-1 CORE 1-45(payload=fs×비트×채널, 48 kHz 64ch 73.728 Mbit/s, 오버헤드 별도, primary/secondary 분리), 1-44(광 접속 프로토콜 확인); IEEE 802.3 100BASE-TX·1000BASE-T 구리 링크 100 m",
    },
    {
      id: "sa1-08", area: "운용·안전", points: 7,
      prompt: "음향 시스템의 전원·잡음·감전 대책입니다. 알맞은 것을 모두 고르세요.",
      blanks: [
        { kind: "choice", label: "알맞은 대책 (모두 고르세요)", options: [
          "콘솔·스테이지박스·네트워크 스위치를 무정전전원장치(UPS)로 보호",
          "켤 때는 음원·콘솔을 먼저, 앰프·파워드 스피커를 마지막에 켜고 끌 때는 반대로",
          "험이 나면 전원 플러그의 보호접지 핀을 떼어 냄",
          "누전차단기가 반복해 떨어지면 우회해서 공연을 진행",
          "케이블을 비상구·피난 통로를 가로질러 두지 않음",
        ], answer: [0, 1, 4], multi: true },
      ],
      explanation: "디지털 콘솔·스테이지박스·스위치는 순간 정전에 재시작하면 공연이 멈추므로 UPS로 보호해요. 앰프를 마지막에 켜고 먼저 끄면 앞단 장비의 켜짐·꺼짐 충격음이 스피커로 나가지 않아요. 보호접지는 감전 보호용이라 험 대책으로 떼면 안 되고, 차단기가 반복해 떨어지면 원인을 찾아야지 보호장치를 무력화하면 안 돼요. 피난 통로와 비상구는 항상 비워 둬요.",
      basis: "official-stage-audio-1 CORE 1-55(보호접지 감전 보호, 피난 통로 유지), 1-52(보호장치 무력화·안전접지 제거 금지); UPS·전원 투입 순서는 일반 운용 관행(원고 미수록)",
    },
    {
      id: "sa1-09", area: "스피커·정렬", points: 7, showWork: true,
      prompt: "기준 위치에서 임펄스 응답을 측정했더니 메인은 35.0 ms, 서브우퍼는 37.5 ms에 도착했습니다(같은 기준 신호).",
      blanks: [
        { kind: "choice", label: "지연을 더할 경로", options: ["메인", "서브우퍼"], answer: [0] },
        { kind: "number", label: "더할 지연", answer: 2.5, abs: 0.05, unit: "ms" },
        { kind: "number", label: "정렬 전 80 Hz에서의 위상차", answer: 72, abs: 0.5, unit: "°" },
      ],
      explanation: "이른 경로인 메인에 37.5 − 35.0 = 2.5 ms를 더해요. 정렬 전 위상차는 φ = 360 f Δt = 360 × 80 × 0.0025 = 72°로, 교차 대역에서 합이 덜 커지는 원인이 돼요. 시간차의 위상은 주파수마다 달라 극성 버튼 하나로 대신할 수 없어요. 정렬 뒤 합성 응답을 다른 좌석에서도 확인해요.",
      basis: "official-stage-audio-1 CORE 1-48(12 ms·15 ms→이른 경로 3 ms 추가, Δφ=360fΔt, 극성으로 지연 대체 불가), 1-34(서브·메인 중첩)",
    },
    {
      id: "sa1-10", area: "시스템 디자인", points: 6, showWork: true,
      prompt: "객석 구조를 분석합니다. 실내 체적 9,000 m³, 전체 표면적 4,500 m², 면적 가중 평균 흡음률 0.25입니다(0.161 계수의 단순식).",
      blanks: [
        { kind: "number", label: "Sabine 잔향시간", answer: 1.288, abs: 0.005, unit: "s" },
        { kind: "number", label: "Eyring 잔향시간", answer: 1.119, abs: 0.005, unit: "s" },
      ],
      explanation: "A = 4500 × 0.25 = 1125 m², Sabine T = 0.161 × 9000 ÷ 1125 ≈ 1.288 s. Eyring T = 0.161 × 9000 ÷ [−4500 × ln(0.75)] ≈ 1449 ÷ 1294.6 ≈ 1.119 s예요. ln은 자연로그이고, 흡음률이 클수록 두 값의 차이가 커져요. 실제 공간은 주파수대·객석 점유에 따라 달라 대역별 측정으로 확인해요.",
      basis: "official-stage-audio-1 CORE 1-14(Sabine 0.161V/A, Eyring 0.161V/[−S ln(1−ᾱ)], 자연로그)",
    },
    {
      id: "sa1-11", area: "운용·안전", points: 6, showWork: true,
      prompt: "무선 마이크 두 대를 가상 주파수 f₁ = 600.0 MHz, f₂ = 600.8 MHz에 두었습니다(원리 계산용이며 국내 사용 채널이 아닙니다). 대표적인 3차 상호변조 성분을 구하세요.",
      blanks: [
        { kind: "number", label: "2f₁ − f₂", answer: 599.2, abs: 0.01, unit: "MHz" },
        { kind: "number", label: "2f₂ − f₁", answer: 601.6, abs: 0.01, unit: "MHz" },
        { kind: "choice", label: "RF 수신 표시는 충분한데 소리가 찌그러질 때 먼저 확인", options: ["송신기 오디오 입력 감도와 콘솔 입력 레벨", "수신 안테나 증폭을 최대로", "송신 출력을 최대로"], answer: [0] },
      ],
      explanation: "2 × 600.0 − 600.8 = 599.2 MHz, 2 × 600.8 − 600.0 = 601.6 MHz예요. 다른 무선기기를 이 주파수에 두면 간섭받을 수 있어, 서로 다른 주파수로만 나누지 말고 모든 송신기의 조합을 함께 검토해요. RF와 오디오는 다른 경로라 수신이 좋아도 입력 과부하로 찌그러질 수 있어요. 실제 주파수는 국내 기술기준과 장비 인증 범위로 정해요.",
      basis: "official-stage-audio-1 CORE 1-46(3차 2f₁−f₂·2f₂−f₁, 950/951→949/952 예제, RF 레벨과 오디오 입력 구별, 국내 허용 조건 확인)",
    },
    {
      id: "sa1-12", area: "운용·안전", points: 6, showWork: true,
      prompt: "합창을 여러 지향성 마이크로 영역을 나눠 수음합니다. 각 마이크에서 담당 성부까지의 거리는 0.6 m입니다.",
      blanks: [
        { kind: "number", label: "3:1 지침에 따른 마이크 사이 최소 거리", answer: 1.8, abs: 0.01, unit: "m" },
        { kind: "number", label: "열린 마이크를 2개에서 8개로 늘릴 때 가용 이득 감소(단순 모델)", answer: 6.02, abs: 0.05, unit: "dB" },
      ],
      explanation: "3:1 지침은 마이크 사이를 담당 음원 거리의 3배 이상 두는 출발점이라 0.6 × 3 = 1.8 m예요. 열린 마이크 수가 2 → 8로 4배가 되면 10 log 4 ≈ 6.02 dB만큼 피드백 전 가용 이득이 줄어요. 필요 없는 마이크는 닫고, 실제 결과는 리허설 레벨에서 확인해요.",
      basis: "official-stage-audio-1 CORE 1-30(3:1 경험칙), 1-51(NOM 2→8 약 6.02 dB 감소), official-stage-audio-2 CORE 1-30(0.3 m→0.9 m 예)",
    },
    {
      id: "sa1-13", area: "운용·안전", points: 7,
      prompt: "무대 상부에 스피커를 매다는 작업과 그 아래 객석 쪽 배선 작업이 같은 시간에 잡혔습니다. 위험성 감소대책의 우선순위를 고르고, 두 작업의 조정 방법을 서술하세요.",
      blanks: [
        { kind: "choice", label: "1순위", options: ["제거·대체", "공학적 대책", "관리적 대책", "개인 보호구"], answer: [0] },
        { kind: "choice", label: "2순위", options: ["제거·대체", "공학적 대책", "관리적 대책", "개인 보호구"], answer: [1] },
        { kind: "choice", label: "3순위", options: ["제거·대체", "공학적 대책", "관리적 대책", "개인 보호구"], answer: [2] },
        { kind: "choice", label: "4순위", options: ["제거·대체", "공학적 대책", "관리적 대책", "개인 보호구"], answer: [3] },
        { kind: "self", label: "작업 조정", model: "상부 매달기와 하부 배선을 같은 구역에서 동시에 하지 않도록 순서를 나누고(먼저 매달기 완료 후 배선, 또는 구역 분리), 매달기 작업 중에는 아래 낙하 위험 구역을 출입 통제한다. 작업 전 회의에서 작업 내용·위험 구역·중지 신호·담당자를 음향·조명·기계·외부 업체와 공유하고, 안전모 등 보호구는 통제와 함께 쓴다. 조건이 바뀌면 위험을 다시 평가한다." },
      ],
      explanation: "감소대책은 위험 자체를 없애거나 바꾸는 것부터, 다음은 방호 장치 같은 공학적 대책, 그다음 작업 순서·통제 같은 관리적 대책, 마지막이 보호구예요. 상부·하부 동시 작업은 순서와 구역을 나눠 낙하 위험 구역에 사람이 없게 하는 것이 핵심이에요. 안전모는 낙하물 위험 자체를 없애지 못해요.",
      basis: "official-stage-audio-1 CORE 1-56(제거/대체→공학적→관리적→보호구, 상부 매달기·하부 배선 동시 작업 순서·구역 조정, 작업 전 점검회의, 안전모가 위험 자체를 없애지 않음)",
    },
    {
      id: "sa1-14", area: "스피커·정렬", points: 6,
      prompt: "언더발코니 좌석에서 메인과 딜레이 스피커를 함께 켜고 핑크노이즈를 들었습니다. 메인만(A)과 비교해 B의 문제와 원인을 고르세요.",
      audio: { clips: [{ label: "A 메인만", source: { type: "pink" } }, { label: "B 함께", source: { type: "pink" }, fx: [{ type: "comb", ms: 2 }] }] },
      blanks: [
        { kind: "choice", label: "문제", options: ["콤필터링", "험", "디스토션(클리핑)", "RF 드롭아웃"], answer: [0] },
        { kind: "choice", label: "도착 시간차가 2 ms일 때 첫 번째로 패이는 주파수", options: ["125Hz", "250Hz", "500Hz", "1kHz"], answer: [1] },
        { kind: "choice", label: "원인과 조치", options: ["두 경로의 도착 시간이 어긋남 — 딜레이 지연을 다시 정렬하고 레벨을 확인", "딜레이 스피커의 극성만 바꾸면 해결", "메인 EQ로 패인 곳을 크게 올림"], answer: [0] },
      ],
      explanation: "같은 소리가 2 ms 차이로 겹쳐 일정 간격으로 패이는 콤필터링이에요. '통 속에서 듣는' 듯 비어 들려요. 첫 상쇄는 f = 1/(2τ) = 1/(2 × 0.002) = 250 Hz이고 그 홀수 배마다 패여요. 지연을 다시 맞추고 레벨 비중을 확인해요. 극성 반전은 시간차를 없애지 못하고, 위치마다 바뀌는 상쇄를 EQ로 크게 올리면 다른 좌석과 헤드룸이 나빠져요.",
      basis: "official-stage-audio-1 CORE 1-29(첫 상쇄 f=1/(2τ), 홀수배), 1-48(극성으로 지연 대체 불가, 깊은 상쇄를 과도한 부스트로 해결하지 않음), 1-33(위치별 comb filter); stage-audio.ts comb(원음 0.6+지연음)",
    },
  ],
};
