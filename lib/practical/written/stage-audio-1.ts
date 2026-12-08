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
      id: "sa1-01", area: "시스템 디자인", points: 8,
      prompt: "약 900석 프로시니엄 극장의 뮤지컬 음향 시스템을 설계합니다. 입력: 무선 헤드셋 16, 오케스트라 피트 마이크 24, 노트북 재생 스테레오. 출력: L·C·R 메인, 서브우퍼, 프런트필, 언더발코니 딜레이, 무대 모니터 4, 인이어 2(스테레오), 로비, 멀티트랙 녹음. 장비: 디지털 믹싱 콘솔, 무대·피트 스테이지박스, 네트워크 스위치, 노트북, 오디오 인터페이스, 파워드 스피커. 블록다이어그램에 담을 신호 흐름을 입력→전송→처리·출력→녹음→원격 제어→전원 순서로 서술하세요.",
      blanks: [
        { kind: "self", label: "블록다이어그램 설명", model: "① 입력: 무선 수신기 16ch와 무대 쪽 입력은 무대 스테이지박스, 피트 마이크 24ch는 피트 스테이지박스에 받는다. 재생 노트북은 오디오 인터페이스를 거쳐 콘솔(또는 네트워크)로 보낸다. ② 전송: 콘솔·스테이지박스·인터페이스를 주(primary) 스위치와 보조(secondary) 스위치에 각각 연결해 서로 분리된 두 네트워크로 이중화하고, 클록 기준 장비를 하나로 정한다. ③ 처리·출력: 메인 L·C·R과 서브 버스, 매트릭스로 프런트필·언더발코니 딜레이·로비 출력을 따로 만들고(구역별 지연·EQ), AUX로 무대 모니터 4와 스테레오 인이어 2를 프리 페이더로 보낸다. 출력은 스테이지박스 출력에서 각 파워드 스피커로 보낸다. ④ 녹음: 네트워크에서 녹음용 노트북으로 원 입력(프리 지점)을 멀티트랙으로, 메인 믹스를 2트랙으로 따로 기록한다. ⑤ 원격 제어: 콘솔·스피커 처리 장비의 제어 포트를 같은 제어 네트워크에 두고 무선 접속점으로 태블릿·노트북 원격 조작, 접속 권한 관리, 유선 예비 제어를 둔다. ⑥ 전원: 콘솔·스테이지박스·스위치는 무정전전원장치(UPS)로 보호하고 보호접지를 유지하며 입출력표·패치 기록을 함께 남긴다." },
      ],
      explanation: "채점 요소는 입력 위치(무대·피트·재생), 주·보조로 분리한 네트워크와 클록 기준, 메인·서브·필·딜레이·로비를 나누는 버스·매트릭스, 프리 페이더 모니터·인이어, 녹음 분기점, 원격 제어 경로와 예비, 전원 보호예요. 물리 단자 번호와 콘솔 채널·버스 이름을 구별해 적고, 한 경로가 바뀌면 메인·모니터·녹음이 동시에 영향을 받는지 표시하면 좋아요.",
      basis: "official-stage-audio-1 CORE 1-40(그룹·AUX·매트릭스 목적별 분배), 1-45(primary/secondary 별도 두 네트워크·클록), 1-49(녹음 분기점·멀티트랙), 1-50(시스템/패치 문서 입력→채널→버스→출력), 1-55(보호접지 유지); UPS는 일반 운용 관행(원고 미수록)",
    },
    {
      id: "sa1-02", area: "시스템 디자인", points: 3,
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
      id: "sa1-03", area: "스피커·정렬", points: 4, showWork: true,
      prompt: "단면도의 기준 좌석에서 잰 거리입니다(음속 343 m/s). 좌석 F: 메인까지 10.29 m, 프런트필까지 1.715 m. 좌석 U: 메인까지 27.44 m, 언더발코니 딜레이까지 3.43 m. 딜레이 스피커 경로에는 메인 경로보다 1.0 ms 큰 처리 지연이 있고, 프런트필 경로의 처리 지연은 메인과 같습니다. 각 스피커에 넣을 출력 지연을 구하세요(도착 시간을 일치시키는 계산).",
      blanks: [
        { kind: "number", label: "프런트필 지연", answer: 25, abs: 0.1, unit: "ms" },
        { kind: "number", label: "언더발코니 딜레이 지연", answer: 69, abs: 0.1, unit: "ms" },
      ],
      explanation: "F: 메인 10.29 ÷ 343 = 30.0 ms, 필 1.715 ÷ 343 = 5.0 ms → 25.0 ms. U: 메인 27.44 ÷ 343 = 80.0 ms, 딜레이 3.43 ÷ 343 = 10.0 ms이고, 그 경로에 이미 1.0 ms가 더 있으므로 80 − 10 − 1 = 69.0 ms예요. 이른 경로에 지연을 더하는 것이 원칙이고, 계산 뒤에는 측정·청취로 합성 결과와 방향감을 확인해요.",
      basis: "official-stage-audio-1 CORE 1-34(t=거리/음속+처리지연, 예제 100/10 ms→90 ms, 추가 처리 5 ms→85 ms), 1-48(이른 경로에 지연 추가)",
    },
    {
      id: "sa1-04", area: "시스템 디자인", points: 3, showWork: true,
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
      id: "sa1-05", area: "스피커·정렬", points: 4, showWork: true,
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
      id: "sa1-06", area: "스피커·정렬", points: 4, showWork: true,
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
      id: "sa1-07", area: "시스템 디자인", points: 4, showWork: true,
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
      id: "sa1-08", area: "운용·안전", points: 3,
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
      id: "sa1-09", area: "스피커·정렬", points: 4, showWork: true,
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
      id: "sa1-10", area: "시스템 디자인", points: 4, showWork: true,
      prompt: "객석 구조를 분석합니다. 실내 체적 9,000 m³, 전체 표면적 4,500 m², 면적 가중 평균 흡음률 0.25입니다(0.161 계수의 단순식).",
      blanks: [
        { kind: "number", label: "Sabine 잔향시간", answer: 1.288, abs: 0.005, unit: "s" },
        { kind: "number", label: "Eyring 잔향시간", answer: 1.119, abs: 0.005, unit: "s" },
      ],
      explanation: "A = 4500 × 0.25 = 1125 m², Sabine T = 0.161 × 9000 ÷ 1125 ≈ 1.288 s. Eyring T = 0.161 × 9000 ÷ [−4500 × ln(0.75)] ≈ 1449 ÷ 1294.6 ≈ 1.119 s예요. ln은 자연로그이고, 흡음률이 클수록 두 값의 차이가 커져요. 실제 공간은 주파수대·객석 점유에 따라 달라 대역별 측정으로 확인해요.",
      basis: "official-stage-audio-1 CORE 1-14(Sabine 0.161V/A, Eyring 0.161V/[−S ln(1−ᾱ)], 자연로그)",
    },
    {
      id: "sa1-11", area: "운용·안전", points: 4, showWork: true,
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
      id: "sa1-12", area: "운용·안전", points: 3, showWork: true,
      prompt: "합창을 여러 지향성 마이크로 영역을 나눠 수음합니다. 각 마이크에서 담당 성부까지의 거리는 0.6 m입니다.",
      blanks: [
        { kind: "number", label: "3:1 지침에 따른 마이크 사이 최소 거리", answer: 1.8, abs: 0.01, unit: "m" },
        { kind: "number", label: "열린 마이크를 2개에서 8개로 늘릴 때 가용 이득 감소(단순 모델)", answer: 6.02, abs: 0.05, unit: "dB" },
      ],
      explanation: "3:1 지침은 마이크 사이를 담당 음원 거리의 3배 이상 두는 출발점이라 0.6 × 3 = 1.8 m예요. 열린 마이크 수가 2 → 8로 4배가 되면 10 log 4 ≈ 6.02 dB만큼 피드백 전 가용 이득이 줄어요. 필요 없는 마이크는 닫고, 실제 결과는 리허설 레벨에서 확인해요.",
      basis: "official-stage-audio-1 CORE 1-30(3:1 경험칙), 1-51(NOM 2→8 약 6.02 dB 감소), official-stage-audio-2 CORE 1-30(0.3 m→0.9 m 예)",
    },
    {
      id: "sa1-13", area: "운용·안전", points: 3,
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
      id: "sa1-14", area: "스피커·정렬", points: 2,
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
    {
      id: "sa1-15", area: "스피커·정렬", points: 2,
      prompt: "헤드폰으로 들어 보세요. A는 두 채널이 같은 소리이고, B는 한쪽 채널에만 짧은 지연을 준 소리입니다. B의 음상이 쏠리는 쪽과 그 이유를 고르세요.",
      audio: { clips: [{ label: "A 두 채널 같음", source: { type: "pluck" } }, { label: "B 한쪽 지연", source: { type: "pluck" }, fx: [{ type: "haas" }] }] },
      blanks: [
        { kind: "choice", label: "쏠리는 쪽", options: ["왼쪽", "가운데 그대로", "오른쪽"], answer: [0] },
        { kind: "choice", label: "이유", options: ["늦게 도착한 소리가 더 크게 들리기 때문", "두 채널의 극성이 반대이기 때문", "먼저 도착한 소리 쪽으로 방향감을 느끼는 선행음 효과"], answer: [2] },
      ],
      explanation: "B는 오른쪽 채널을 약 15 ms 늦췄어요. 비슷한 소리가 짧은 시간차로 오면 먼저 도착한 왼쪽으로 방향감을 느끼는 선행음 효과예요. 늦은 소리도 음량·음색에는 기여해요. 지연 스피커를 정렬할 때도 도착 시간·레벨·커버리지를 함께 보고, 짧은 지연이면 항상 음상이 안전하다는 고정 규칙은 없어요.",
      basis: "official-stage-audio-1 CORE 1-12 표(선행음 효과=먼저 도착한 소리가 방향감에 크게 작용, 지연 스피커 운용 시 도착 시간·레벨·커버리지 확인); stage-audio.ts haas=오른쪽 약15ms 지연",
    },
    {
      id: "sa1-16", area: "운용·안전", points: 2,
      prompt: "드럼 채널에 게이트를 걸었습니다. 원음(A)과 비교해 B에서 생긴 문제와, 먼저 다시 확인할 설정을 고르세요.",
      audio: { clips: [{ label: "A 원음", source: { type: "drums" } }, { label: "B 게이트", source: { type: "drums" }, fx: [{ type: "gate" }] }] },
      blanks: [
        { kind: "choice", label: "문제", options: ["컴프레서 펌핑", "게이트가 음의 꼬리를 잘라냄", "콤필터링", "험"], answer: [1] },
        { kind: "choice", label: "먼저 확인할 설정", options: ["메이크업 게인", "리버브 pre-delay", "hold·release와 검출 조건", "채널 극성"], answer: [2] },
      ],
      explanation: "타격 뒤 울림이 뚝 끊겨 부자연스러워요. 게이트는 검출 조건에 따라 신호를 감쇠·개방하므로 열린 상태를 유지하는 hold, 닫히며 감쇠하는 release, 검출 조건과 감쇠 범위를 확인해요. 게이트가 신호와 겹친 잡음까지 골라 없애지는 않아요.",
      basis: "official-stage-audio-1 CORE 1-38 표(게이트=검출 조건에 따라 감쇠·개방, 범위·hold·release·검출 조건 확인, 게이트 hold=유지·release=감쇠로 돌아감); stage-audio.ts gate",
    },
    {
      id: "sa1-17", area: "시스템 디자인", points: 2,
      prompt: "원음(A)과 비교해 B에 걸린 효과를 고르세요.",
      audio: { clips: [{ label: "A 원음", source: { type: "music" } }, { label: "B 효과", source: { type: "music" }, fx: [{ type: "phaser" }] }] },
      blanks: [{ kind: "choice", label: "걸린 효과", options: ["코러스", "플랜저", "페이저", "딜레이", "리버브"], answer: [2] }],
      explanation: "페이저예요. 위상 변화를 가진 경로(올패스 필터)를 원음과 합쳐 몇 곳의 상쇄·보강이 천천히 움직이며 '슈웅' 하고 흘러가요. 짧은 가변 지연과 원음을 합쳐 촘촘한 간섭 무늬가 움직이면 플랜저, 변조된 지연으로 겹친 듯 넓어지면 코러스예요. 페이저는 일정 시간 지연과 구별해요.",
      basis: "official-stage-audio-1 CORE 1-39 표(페이저=위상 변화 경로 합산의 이동 상쇄/보강·일정 시간 지연과 구별, 플랜저=짧은 가변 지연과 원음 합산, 코러스=변조 지연) / 1-37 올패스; stage-audio.ts phaser",
    },
    {
      id: "sa1-18", area: "시스템 디자인", points: 3, showWork: true,
      prompt: "어느 음원에서 2 m 떨어진 곳의 레벨이 90 dB입니다. 자유음장·같은 방향에서 8 m 떨어진 곳의 레벨을 (1) 이상 점음원 모델과 (2) 이상적인 선음원의 원통 확산 영역 모델로 각각 구하세요.",
      blanks: [
        { kind: "number", label: "점음원 8 m", answer: 77.96, abs: 0.05, unit: "dB" },
        { kind: "number", label: "선음원 8 m", answer: 83.98, abs: 0.05, unit: "dB" },
      ],
      explanation: "점음원은 음압 ∝ 1/r이라 ΔL = −20 log₁₀(8/2) = −12.04 dB → 77.96 dB. 원통 확산 영역의 선음원은 강도 ∝ 1/r이라 −10 log₁₀4 = −6.02 dB → 83.98 dB예요. 실제 유한 길이 배열은 거리·길이·주파수에 따라 두 모델 사이를 오가므로 모든 거리에 −3 dB/배를 적용하지 않아요.",
      basis: "official-stage-audio-1 CORE 1-5 표·예제(점음원 거리2배 −6.02dB·2m90dB→8m 77.96dB, 이상 선음원 원통 확산 강도∝1/r 거리2배 −3.01dB, 유한 배열은 −3dB 일괄 적용 불가)",
    },
    {
      id: "sa1-19", area: "시스템 디자인", points: 3, showWork: true,
      prompt: "업무용 장비(+4 dBu)와 일반용 장비(−10 dBV)를 연결합니다. 두 기준레벨의 전압(V RMS)과, 두 전압의 레벨 차(dB)를 구하세요.",
      blanks: [
        { kind: "number", label: "+4 dBu", answer: 1.228, tolerance: 0.005, unit: "V" },
        { kind: "number", label: "−10 dBV", answer: 0.3162, tolerance: 0.005, unit: "V" },
        { kind: "number", label: "레벨 차", answer: 11.79, abs: 0.05, unit: "dB" },
      ],
      explanation: "+4 dBu = 0.775 × 10^(4/20) ≈ 1.228 V, −10 dBV = 1 × 10^(−10/20) ≈ 0.3162 V예요. 차는 20 log₁₀(1.228 ÷ 0.3162) ≈ 11.79 dB로, 숫자만 빼서 14 dB라고 하지 않아요. dBu와 dBV는 기준 전압(0.775 V·1 V)이 달라 같은 전압이면 dBu ≈ dBV + 2.214예요.",
      basis: "official-stage-audio-1 CORE 1-22 표·예제(dBu=20log(V/0.775), dBV=20log(V/1), +4dBu≈1.228V, −10dBV≈0.3162V, 차 약11.79dB·14dB 아님, dBu≈dBV+2.214)",
    },
    {
      id: "sa1-20", area: "시스템 디자인", points: 3, showWork: true,
      prompt: "한 신호 경로의 최대 허용 레벨이 +24 dBu, 공칭 운용 레벨이 +4 dBu, 잡음 레벨이 −56 dBu입니다(같은 대역·가중치·경로). 헤드룸, S/N, 다이내믹레인지를 구하세요.",
      blanks: [
        { kind: "number", label: "헤드룸", answer: 20, abs: 0, unit: "dB" },
        { kind: "number", label: "S/N", answer: 60, abs: 0, unit: "dB" },
        { kind: "number", label: "다이내믹레인지", answer: 80, abs: 0, unit: "dB" },
      ],
      explanation: "헤드룸 = 최대 − 운용 = 24 − 4 = 20 dB, S/N = 운용 − 잡음 = 4 − (−56) = 60 dB, 다이내믹레인지 = 최대 − 잡음 = 80 dB(= 헤드룸 + S/N)예요. 세 값은 같은 단위·측정 조건일 때만 이렇게 이어지고, dBu와 dBFS는 정렬 기준 없이 바로 바꾸지 않아요.",
      basis: "official-stage-audio-1 CORE 1-36 표·예제(헤드룸=최대−운용 +24/+4→20, S/N +4/−56→60, DR=헤드룸+S/N→80, 같은 기준 전제, dBu/dBFS 직접 치환 안 함)",
    },
    {
      id: "sa1-21", area: "스피커·정렬", points: 4,
      prompt: "크로스오버 필터에 대해 답하세요. (1) 표준 3차 저역/고역 필터의 먼 차단 대역 기울기, (2) 차단점에서 각각 −3.01 dB인 두 출력을 같은 위상으로 합쳤을 때의 레벨 변화, (3) 이상적인 LR4 두 출력을 반대 극성으로 합쳤을 때 차단점의 결과를 고르세요.",
      blanks: [
        { kind: "number", label: "3차 기울기", answer: 18, abs: 0, unit: "dB/oct" },
        { kind: "number", label: "−3.01 dB 두 출력 동상 합", answer: 3.01, abs: 0.05, unit: "dB" },
        { kind: "choice", label: "LR4 반대 극성 합", options: ["차단점에서 상쇄", "차단점에서 +6 dB", "변화 없음"], answer: [0] },
      ],
      explanation: "표준 n차 필터의 먼 차단 대역 기울기는 약 6n dB/oct라 3차는 18 dB/oct예요. −3.01 dB(진폭 약 0.707) 두 개를 동상으로 합치면 진폭 √2, 약 +3.01 dB예요. LR4는 차단점에서 각 −6.02 dB(0.5)라 동상이면 0.5 + 0.5 = 1(0 dB), 같은 크기를 반대 극성으로 합치면 이상적으로 상쇄돼요. 실제 유닛의 위상·위치는 측정으로 확인해요.",
      basis: "official-stage-audio-1 CORE 1-32 표·예제(차수 n 약6n dB/oct, 1~4차 6·12·18·24, 동일 위상 −3.01dB 두 출력 합 √2 약+3.01dB, LR4 차단점 −6.02dB·동상 합 0dB, 반대 극성 합산 시 상쇄)",
    },
    {
      id: "sa1-22", area: "스피커·정렬", points: 3, showWork: true,
      prompt: "대역통과 필터의 −3 dB 끝점이 800 Hz와 1250 Hz입니다(기하 중심 조건). 중심 주파수, Hz 폭, Q, 옥타브 폭을 구하세요.",
      blanks: [
        { kind: "number", label: "중심 주파수", answer: 1000, abs: 1, unit: "Hz" },
        { kind: "number", label: "폭", answer: 450, abs: 1, unit: "Hz" },
        { kind: "number", label: "Q", answer: 2.22, abs: 0.02 },
        { kind: "number", label: "옥타브 폭", answer: 0.644, abs: 0.005, unit: "oct" },
      ],
      explanation: "f0 = √(800 × 1250) = 1000 Hz, BW = 1250 − 800 = 450 Hz, Q = f0/BW = 1000 ÷ 450 ≈ 2.22, 옥타브 폭 = log₂(1250/800) ≈ 0.644 oct예요. Hz 폭·Q·옥타브 폭은 서로 다른 표현이라 같은 숫자로 다루지 않고, 제품마다 벨 EQ 폭 정의가 다를 수 있어요.",
      basis: "official-stage-audio-1 CORE 1-37 표·예제(Q=f0/(fH−fL), 800·1250Hz→f0 1000·폭450·Q≈2.22·log2(1250/800)≈0.644oct, 제품별 폭 정의 다름)",
    },
    {
      id: "sa1-23", area: "운용·안전", points: 3, showWork: true,
      prompt: "컴프레서의 문턱이 −20 dB, 입력이 −8 dB입니다(hard knee, 메이크업 0, 같은 레벨 기준). 압축비 4:1과 2:1일 때의 정적 출력과 게인 감소량을 각각 구하세요.",
      blanks: [
        { kind: "number", label: "4:1 출력", answer: -17, abs: 0.05, unit: "dB" },
        { kind: "number", label: "4:1 감소량", answer: 9, abs: 0.05, unit: "dB" },
        { kind: "number", label: "2:1 출력", answer: -14, abs: 0.05, unit: "dB" },
        { kind: "number", label: "2:1 감소량", answer: 6, abs: 0.05, unit: "dB" },
      ],
      explanation: "문턱 위 초과분은 −8 − (−20) = 12 dB예요. 4:1이면 출력 = −20 + 12/4 = −17 dB, 감소량 9 dB. 2:1이면 −20 + 12/2 = −14 dB, 감소량 6 dB예요. 낮은 압축비는 변화 폭을 덜 줄여요. 여기에 메이크업을 더해도 주 압축단의 감소량은 그대로 구분해서 읽어요.",
      basis: "official-stage-audio-1 CORE 1-38 표·예제(문턱−20·입력−8·4:1→−17·감소9, 2:1→−14·감소6, 메이크업+3과 감소량 구별)",
    },
    {
      id: "sa1-24", area: "시스템 디자인", points: 3, showWork: true,
      prompt: "곡의 템포가 90 BPM(4분음표 = 1박)입니다. 템포 연동 딜레이에 쓸 4분음표, 8분음표, 점8분음표, 4분음표 셋잇단음표의 길이를 ms로 구하세요.",
      blanks: [
        { kind: "number", label: "4분음표", answer: 666.67, abs: 0.5, unit: "ms" },
        { kind: "number", label: "8분음표", answer: 333.33, abs: 0.5, unit: "ms" },
        { kind: "number", label: "점8분음표", answer: 500, abs: 0.5, unit: "ms" },
        { kind: "number", label: "4분음표 셋잇단", answer: 444.44, abs: 0.5, unit: "ms" },
      ],
      explanation: "4분음표 = 60000 ÷ 90 ≈ 666.67 ms, 8분음표는 그 1/2인 333.33 ms, 점8분음표는 8분음표의 1.5배인 500 ms예요. 4분음표 셋잇단은 4분음표 2개 길이에 3개를 넣으므로 기준 박의 2/3, 약 444.44 ms예요. BPM의 박 단위를 먼저 확인해요.",
      basis: "official-stage-audio-1 CORE 1-39 표·예제(60000/BPM, 120BPM 4분500·8분250·점8분375·4분 셋잇단 약333.33=기준박2/3·16분125, 박 단위 확인)",
    },
    {
      id: "sa1-25", area: "시스템 디자인", points: 3, showWork: true,
      prompt: "전체 입력 범위가 2 V(피크 대 피크)인 16비트 균일 양자화 모델이 있습니다. (1) 양자화 간격 Δ, (2) 균일 분포 근사의 양자화 오차 RMS를 μV로 구하고, (3) 샘플 피크가 전범위 피크의 절반인 신호의 레벨(dBFS)을 구하세요.",
      blanks: [
        { kind: "number", label: "Δ", answer: 30.52, tolerance: 0.005, unit: "μV" },
        { kind: "number", label: "오차 RMS", answer: 8.81, tolerance: 0.01, unit: "μV" },
        { kind: "number", label: "레벨", answer: -6.02, abs: 0.05, unit: "dBFS" },
      ],
      explanation: "Δ = 2 V ÷ 2¹⁶ = 2 ÷ 65536 ≈ 30.52 μV, 오차 RMS = Δ/√12 ≈ 8.81 μV예요. 피크가 절반이면 20 log₁₀0.5 ≈ −6.02 dBFS(샘플 피크 기준)예요. 이는 이상 모델이라 실제 변환기의 아날로그 잡음·왜곡은 따로 보고, 피크와 RMS 미터 정의를 섞지 않아요.",
      basis: "official-stage-audio-1 CORE 1-42 표·예제(Δ=VFSR/2^B, 오차 RMS Δ/√12, 2V·16비트→Δ≈30.52µV·RMS≈8.81µV, 전범위 피크 절반 약−6.02dBFS 샘플 피크 기준)",
    },
    {
      id: "sa1-26", area: "시스템 디자인", points: 3, showWork: true,
      prompt: "48 kHz 시스템입니다. (1) 128표본의 고정 지연 시간, (2) 두 독립 클록 사이 10 ppm 상대 편차가 만드는 초당 표본 차, (3) 지터만 고려할 때 10 kHz 사인파·RMS 지터 10 ns의 지터 제한 SNR(−20 log₁₀(2πf·σt))을 구하세요.",
      blanks: [
        { kind: "number", label: "128표본 지연", answer: 2.667, tolerance: 0.005, unit: "ms" },
        { kind: "number", label: "초당 표본 차", answer: 0.48, abs: 0.005, unit: "표본/s" },
        { kind: "number", label: "지터 제한 SNR", answer: 64.04, abs: 0.1, unit: "dB" },
      ],
      explanation: "128 ÷ 48000 ≈ 2.667 ms, 48000 × 10 × 10⁻⁶ = 0.48 표본/s예요. 지터 SNR = −20 log₁₀(2π × 10000 × 10 × 10⁻⁹) ≈ 64.04 dB로, 같은 지터에서도 입력 주파수가 높을수록 영향이 커져요. 일정한 고정 지연과 표본 시점이 흔들리는 지터는 다른 현상이고, 이름이 같은 48 kHz라도 독립 클록끼리는 속도 차가 있을 수 있어요.",
      basis: "official-stage-audio-1 CORE 1-43 표·예제(96표본 2.00ms, 10ppm→0.48표본/s, 지터 SNR −20log(2πfσ) 20kHz·10ns→58.02dB·2kHz→78.02dB, 고정 지연과 지터 구별)",
    },
    {
      id: "sa1-27", area: "시스템 디자인", points: 3, showWork: true,
      prompt: "임펄스응답의 50 ms 이전 에너지가 3, 이후 에너지가 1입니다. D50(%)과 같은 50 ms 경계의 C50을 구하세요.",
      blanks: [
        { kind: "number", label: "D50", answer: 75, abs: 0.1, unit: "%" },
        { kind: "number", label: "C50", answer: 4.77, abs: 0.05, unit: "dB" },
      ],
      explanation: "D50 = 100 × 3/(3 + 1) = 75 %로 전체 중 초기 에너지 비율이에요. C50 = 10 log₁₀(3/1) ≈ 4.77 dB로 초기/후기 에너지의 비예요. 분모가 다르므로 D와 C를 서로 바꿀 때는 C = 10 log₁₀[D/(1 − D)](D는 0~1)를 써요.",
      basis: "official-stage-audio-1 CORE 1-16 표·예제(D50=100×E0~50/E전체, C=10log(초기/후기), 2:1→D50 66.67%·C50 3.01dB, C50=10log[D/(1−D)])",
    },
    {
      id: "sa1-28", area: "운용·안전", points: 3, showWork: true,
      prompt: "작업 공간의 소음이 66 dB와 76 dB로 같은 시간씩 이어졌습니다. 이 구간의 등가소음레벨 Leq와, 두 숫자의 산술 평균을 구하세요.",
      blanks: [
        { kind: "number", label: "Leq", answer: 73.4, abs: 0.05, unit: "dB" },
        { kind: "number", label: "산술 평균", answer: 71, abs: 0, unit: "dB" },
      ],
      explanation: "Leq = 10 log₁₀[(10^6.6 + 10^7.6)/2] ≈ 73.40 dB예요. 산술 평균 (66 + 76)/2 = 71 dB는 에너지 평균이 아니어서 Leq와 달라요. 큰 레벨 쪽이 에너지에 더 크게 기여하기 때문이에요.",
      basis: "official-stage-audio-1 CORE 1-18 표·예제(Leq=같은 에너지의 일정 레벨, 60·70dB 같은 시간→10log[(10^6+10^7)/2]≈67.40dB, 산술 평균 65dB와 다름)",
    },
    {
      id: "sa1-29", area: "운용·안전", points: 4,
      prompt: "공연법령에 따른 안전관리조직과 안전교육 기준입니다. (1) 1,000석 이상 공연장의 안전관리담당자 최소 인원, (2) 공연장 외에서 3,000명 이상 관람이 예상될 때 안전관리담당자 최소 인원, (3) 공연자 교육, (4) 안전총괄책임자, (5) 안전관리담당자의 교육 시간을 쓰세요.",
      blanks: [
        { kind: "number", label: "1,000석 이상 공연장 담당자", answer: 2, abs: 0, unit: "명 이상" },
        { kind: "number", label: "공연장 외 3,000명 이상 담당자", answer: 2, abs: 0, unit: "명 이상" },
        { kind: "number", label: "공연자 교육", answer: 1, abs: 0, unit: "시간 이상" },
        { kind: "number", label: "안전총괄책임자 교육", answer: 4, abs: 0, unit: "시간 이상" },
        { kind: "number", label: "안전관리담당자 교육", answer: 8, abs: 0, unit: "시간 이상" },
      ],
      explanation: "공연장은 객석 수로, 공연장 외는 예상 관람 인원으로 나눠요. 1,000석 이상 공연장과 3,000명 이상 예상 공연장 외 공연은 모두 총괄 1명 + 담당 2명 이상이에요(500~1,000석 미만, 1,000~3,000명 미만은 담당 1명). 교육은 공연자 공연 전 1시간, 총괄 4시간, 담당 8시간 이상이고, 총괄·담당은 지정 후 6개월 이내에 처음 받고, 이후 매 2년이 되는 날 전후 3개월 이내에 다시 받아요. 실제 적용 전 현행 법령을 확인해요.",
      basis: "official-stage-audio-1 CORE 1-54 표·예제(조직: 공연장 1,000석 이상 총괄1+담당2, 공연장 외 3,000명 이상 총괄1+담당2; 교육 공연자1h·총괄4h·담당8h, 지정 후 6개월·매2년) / 공연법 시행령 제9조의3제1항·별표 1의2(안전관리조직 설치기준: 1천석 이상 공연장·공연장 외 3천명 이상 담당 2명 이상), 제9조의4제1항(안전교육: 공연자 공연 전 1시간, 총괄 4시간, 담당 8시간 이상; 지정 후 6개월 이내·매 2년 전후 3개월 이내) — 국가법령정보센터 현행(대통령령 제36615호, 2026. 8. 28. 시행) 원문 대조 2026-12-08",
    },
    {
      id: "sa1-30", area: "운용·안전", points: 3,
      prompt: "어떤 소리가 1 kHz 순음 60 dB SPL과 같은 크기로 들립니다. 이 소리의 음량레벨을 쓰고, dB(A) 측정값을 이 값으로 그대로 바꿔 읽어도 되는지 고르세요.",
      blanks: [
        { kind: "number", label: "음량레벨", answer: 60, abs: 0, unit: "phon" },
        { kind: "choice", label: "dB(A) = phon으로 읽기", options: ["된다 — A 가중치가 등청감곡선과 같다", "안 된다 — A 가중치는 측정 필터일 뿐 등청감과 같지 않다"], answer: [1] },
      ],
      explanation: "phon은 같은 크기로 들리는 1 kHz 순음의 dB SPL로 나타낸 음량레벨이라 60 phon이에요. A 가중치는 주파수별 보정을 하는 측정 필터라 개인의 음량이나 모든 신호의 등청감을 정확히 나타내지 않아요. 저음과 1 kHz를 같은 dB SPL로 틀어도 같은 크기로 들린다고 단정할 수 없어요.",
      basis: "official-stage-audio-1 CORE 1-11 표·예제(phon=동일 음량 1kHz 순음 dB SPL, 1kHz 60dB SPL 등청감→60phon, A 가중치는 측정 필터·phon과 치환 안 함)",
    },
  ],
};
