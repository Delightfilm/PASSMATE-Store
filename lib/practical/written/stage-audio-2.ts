import type { WrittenSet } from "../written-types";
import { OCTAVE, fmtHz } from "../stage-audio";

/**
 * 무대음향 2급 실기 연습 (과목: 무대음향 Ⅰ·Ⅱ, 100점 만점)
 * 근거: 국립극장 2026년도 출제기준표(실기) 무대음향 6개 대분류(시스템 디자인·음향이론과 청취·설치·운용·마이크로폰·최적화),
 *       2026 공지 장비(디지털 믹싱 콘솔·파워드 스피커·노트북·오디오 인터페이스),
 *       passmate-store-pdf/_production/jobs/official-stage-audio-2/draft 원고(사실 검수 완료본)와 1·3급 원고의 기초 단원.
 * 응시 후기로 알려진 2급 형태(디지털 콘솔 실습: 멀티트랙 문제 찾기·인이어 믹스·사이드체인 더킹·채널 지연,
 * 디지털 오디오 네트워크 구성·IP, 레벨, 3.5 mm→XLR 결선, MS 수음, 구역 스피커 청음 진단)를 따랐다.
 * 특정 제조사 콘솔의 메뉴는 쓰지 않는다. 소리는 브라우저 합성음이다.
 */

const octaveOptions = OCTAVE.map(fmtHz);
const ZONE_PROBLEMS = ["디스토션(클리핑)", "험", "버즈", "극성 반전", "고음 과다", "저음 부족", "콤필터링", "RF 드롭아웃"];

/** ①스타 ②데이지 체인 ③주·보조 두 네트워크 */
const SCENE_NETWORK = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400" font-family="Malgun Gothic, Noto Sans KR, sans-serif">
<rect width="640" height="400" fill="#ffffff"/>
<g fill="none" stroke="#94a3b8" stroke-width="2"><rect x="8" y="14" width="200" height="372" rx="14"/><rect x="220" y="14" width="200" height="372" rx="14"/><rect x="432" y="14" width="200" height="372" rx="14"/></g>
<g font-size="22" font-weight="700" fill="#1e3a5f" text-anchor="middle"><text x="108" y="46">①</text><text x="320" y="46">②</text><text x="532" y="46">③</text></g>
<g stroke="#2563eb" stroke-width="3">
<line x1="58" y1="97" x2="108" y2="200"/><line x1="158" y1="97" x2="108" y2="200"/><line x1="58" y1="307" x2="108" y2="200"/><line x1="158" y1="307" x2="108" y2="200"/>
<line x1="320" y1="97" x2="320" y2="167"/><line x1="320" y1="167" x2="320" y2="237"/><line x1="320" y1="237" x2="320" y2="307"/>
<line x1="532" y1="92" x2="482" y2="200"/><line x1="482" y1="200" x2="482" y2="307"/><line x1="482" y1="200" x2="582" y2="307"/>
</g>
<g stroke="#f59e0b" stroke-width="3" stroke-dasharray="8 5" fill="none">
<path d="M545 97 L582 200"/><path d="M582 200 L496 307"/><path d="M582 200 L590 307"/>
</g>
<g fill="#dbeafe" stroke="#1e3a5f" stroke-width="2">
<rect x="68" y="185" width="80" height="30" rx="6" fill="#1e3a5f"/>
<rect x="20" y="78" width="76" height="38" rx="8"/><rect x="120" y="78" width="76" height="38" rx="8"/><rect x="20" y="288" width="76" height="38" rx="8"/><rect x="120" y="288" width="76" height="38" rx="8"/>
<rect x="272" y="78" width="96" height="38" rx="8"/><rect x="272" y="148" width="96" height="38" rx="8"/><rect x="272" y="218" width="96" height="38" rx="8"/><rect x="272" y="288" width="96" height="38" rx="8"/>
<rect x="442" y="186" width="80" height="30" rx="6" fill="#1e3a5f"/><rect x="545" y="186" width="80" height="30" rx="6" fill="#1e3a5f"/>
<rect x="490" y="73" width="84" height="38" rx="8"/><rect x="444" y="288" width="76" height="38" rx="8"/><rect x="548" y="288" width="76" height="38" rx="8"/>
</g>
<g font-size="15" fill="#1e3a5f" text-anchor="middle">
<text x="58" y="103">콘솔</text><text x="158" y="103">박스1</text><text x="58" y="313">박스2</text><text x="158" y="313">박스3</text>
<text x="320" y="103">콘솔</text><text x="320" y="173">박스1</text><text x="320" y="243">박스2</text><text x="320" y="313">박스3</text>
<text x="532" y="98">콘솔</text><text x="482" y="313">박스1</text><text x="586" y="313">박스2</text>
</g>
<g font-size="14" fill="#ffffff" text-anchor="middle"><text x="108" y="205">스위치</text><text x="482" y="206">스위치 P</text><text x="585" y="206">스위치 S</text></g>
<g font-size="13" fill="#334155"><line x1="446" y1="350" x2="476" y2="350" stroke="#2563eb" stroke-width="3"/><text x="482" y="355">1번 포트</text><line x1="446" y1="372" x2="476" y2="372" stroke="#f59e0b" stroke-width="3" stroke-dasharray="8 5"/><text x="482" y="377">2번 포트</text></g>
<text x="320" y="355" font-size="13" fill="#334155" text-anchor="middle">장비의 2번 포트로 다음 장비 연결</text>
</svg>`;

export const stageAudio2Set: WrittenSet = {
  slug: "무대음향-2급",
  subject: "무대음향 Ⅰ·Ⅱ",
  timeLimitSeconds: 3000,
  items: [
    {
      id: "sa2-01", area: "청음 진단", points: 6,
      prompt: "멀티트랙 재생 중 킥 드럼의 인(in)·아웃(out) 두 마이크 채널을 왼쪽·오른쪽으로 나눠 헤드폰으로 들려줍니다(두 채널은 같은 신호로 단순화). 정상(A)과 비교해 B 채널 구성의 문제와 먼저 할 조치를 고르세요.",
      audio: { clips: [{ label: "A 정상", source: { type: "drums" } }, { label: "B 문제", source: { type: "drums" }, fx: [{ type: "polarity" }] }] },
      blanks: [
        { kind: "choice", label: "문제", options: ["극성 반전", "험", "디스토션(클리핑)", "콤필터링", "게이트 과다"], answer: [0] },
        { kind: "choice", label: "조치", options: ["한 채널의 극성(Ø)을 바꾼 뒤 두 채널을 합쳐 들으며 확인", "두 채널의 입력 게인을 함께 올림", "아웃 채널에 리버브를 더 보냄", "두 채널을 모두 같은 쪽으로 팬"], answer: [0] },
      ],
      explanation: "한쪽 채널의 극성이 반대예요. 헤드폰에서는 킥이 가운데 모이지 않고 양옆으로 퍼지며 속이 빈 듯 들리고, 메인에서 두 채널이 합쳐지면 저음이 크게 빠져요. 서로 다른 헤드를 받는 두 마이크는 극성이 반대로 잡힐 수 있어요. 한 채널의 극성을 바꾼 뒤 합산 소리로 확인하는데, 극성 버튼은 도착 시간을 앞당기지 않으니 시간차가 남으면 채널 지연도 따로 맞춰요.",
      basis: "official-stage-audio-2 CORE 1-2(극성=부호 반전, 극성 버튼은 도착 시간을 이동시키지 않음), 1-30(다중 마이크 시간·극성·레벨, 극성 반전만으로 전대역 시간차 해소 불가); stage-audio.ts polarity=오른쪽 채널 부호 반전",
    },
    {
      id: "sa2-02", area: "청음 진단", points: 6,
      prompt: "솔로 악기 채널을 들어 보니 연주가 없을 때도 잡음이 깔립니다. 정상(A)과 비교해 B의 잡음 종류와 먼저 할 일을 고르세요.",
      audio: { clips: [{ label: "A 정상", source: { type: "pluck" } }, { label: "B 문제", source: { type: "pluck" }, fx: [{ type: "buzz" }] }] },
      blanks: [
        { kind: "choice", label: "잡음", options: ["험", "버즈", "히스", "팝", "RF 드롭아웃"], answer: [1] },
        { kind: "choice", label: "먼저 할 일", options: ["그 채널의 케이블·DI·연결 경로를 정상 경로와 하나씩 바꿔 비교", "전원 플러그의 보호접지 핀을 떼어 냄", "게이트를 강하게 걸어 잡음을 숨김", "메인 EQ에서 1 kHz 위를 모두 깎음"], answer: [0] },
      ],
      explanation: "전원 주파수(60 Hz)를 바탕으로 날카로운 배음이 많은 '지지직' 소리라 버즈예요. 낮게 '웅—' 하는 것은 험, 넓은 대역의 '쉬—'는 히스예요. 원인은 접지 루프·전원 유도·불균형 연결·장치 결함 등 여러 가지라서, 한 채널만 그렇다면 그 경로의 케이블·DI·패치를 정상 경로와 하나씩 바꿔 원인을 좁혀요. 보호접지를 떼는 것은 감전 위험이 있어 금지이고, 게이트는 연주 중 잡음을 없애지 못해요.",
      basis: "official-stage-audio-2 CORE 1-20(험의 원인 여러 가지, 보호접지 임의 제거 금지), 1-42(한 소스·한 경로·한 변수씩 분리), 1-38(게이트는 신호와 겹친 잡음 선택 제거 아님); stage-audio.ts buzz=60 Hz 톱니파 900 Hz 위 성분",
    },
    {
      id: "sa2-03", area: "청음 진단", points: 6,
      prompt: "로비 구역 스피커에서 나오는 소리입니다. 정상(A)과 비교해 구역 스피커 B의 문제와 알맞은 조치를 고르세요.",
      audio: { clips: [{ label: "A 정상", source: { type: "music" } }, { label: "B 구역", source: { type: "music" }, fx: [{ type: "clip" }] }] },
      blanks: [
        { kind: "choice", label: "문제", options: ZONE_PROBLEMS, answer: [0] },
        { kind: "choice", label: "조치", options: ["그 구역 출력 경로를 따라 클리핑이 처음 생기는 지점을 찾아 레벨을 다시 맞춤", "콘솔 메인 페이더만 낮춤", "스피커 극성을 바꿈", "고음을 크게 올려 선명하게 만듦"], answer: [0] },
      ],
      explanation: "음량은 비슷한데 큰 소리마다 파형이 잘려 거칠게 찌그러지는 디스토션(클리핑)이에요. 구역 출력(매트릭스)·전송·앰프나 파워드 스피커 입력 중 어디서 처음 잘리는지 미터와 표시로 찾아 그 지점 앞의 레벨을 낮춰요. 앞단에서 이미 잘린 파형은 뒤에서 레벨을 줄여도 원래대로 돌아오지 않고, 메인 페이더는 로비 출력과 다른 경로일 수 있어요.",
      basis: "official-stage-audio-2 CORE 1-35(클리핑은 생긴 지점에서 해결, 합산 지점 과입력), 1-23(이미 잘린 파형은 복원 불가), 1-42 증상표(왜곡: 입력/처리/합산/출력 피크); stage-audio.ts clip=과구동 후 레벨 보정",
    },
    {
      id: "sa2-04", area: "청음 진단", points: 6,
      prompt: "객석 사이드 구역 스피커입니다. 정상(A)과 비교해 B의 문제와, 변화가 생긴 옥타브 대역을 고르세요.",
      audio: { clips: [{ label: "A 정상", source: { type: "music" } }, { label: "B 구역", source: { type: "music" }, fx: [{ type: "peak", freq: 8000, gain: 12, q: 1.4 }] }] },
      blanks: [
        { kind: "choice", label: "문제", options: ZONE_PROBLEMS, answer: [4] },
        { kind: "choice", label: "대역", options: octaveOptions, answer: [OCTAVE.indexOf(8000)] },
      ],
      explanation: "8 kHz 대역이 약 12 dB 솟아 하이햇·자음이 '치익' 하고 쏘는 고음 과다예요. 그 구역 출력 EQ에서 해당 대역을 좁게 줄이되, 스피커 방향·고음 유닛 상태와 다른 위치의 소리도 함께 확인해요. 한 자리에서 들은 결과만으로 전체 구역을 단정하지 않아요.",
      basis: "official-stage-audio-2 CORE 1-37(벨형 PEQ 중심·게인·폭), 1-48(여러 관측점 확인), 1-7(청감); 옥타브 중심주파수 표기",
    },
    {
      id: "sa2-05", area: "청음 진단", points: 6,
      prompt: "무선 보컬 마이크 채널입니다. 정상(A)과 비교해 B의 문제를 고르고, 먼저 점검할 것을 모두 고르세요.",
      audio: { clips: [{ label: "A 정상", source: { type: "music" } }, { label: "B 문제", source: { type: "music" }, fx: [{ type: "dropout" }] }] },
      blanks: [
        { kind: "choice", label: "문제", options: ["RF 드롭아웃", "버즈", "피드백", "극성 반전", "게이트 과다"], answer: [0] },
        { kind: "choice", label: "점검할 것 (모두 고르세요)", options: ["수신 안테나 위치와 송신기까지의 경로", "송신기 배터리 상태", "다른 무선기기와의 주파수 간섭·호환", "리버브 리턴 레벨", "메인 스피커 극성"], answer: [0, 1, 2], multi: true },
      ],
      explanation: "소리가 순간순간 끊기면서 '칙' 하는 잡음이 튀는 RF 드롭아웃이에요. 전파 경로(안테나 위치·가림·다중경로), 송신기 배터리·착용 위치, 다른 송신기와의 간섭이나 상호변조를 확인해요. 수신 표시가 좋아도 오디오 입력이 과하면 찌그러질 수 있으니 RF와 오디오(AF)는 따로 봐요. 리버브나 스피커 극성은 끊김과 관계가 없어요.",
      basis: "official-stage-audio-2 CORE 1-32(외부간섭·다중경로·상호변조, RF와 AF 별도, 배터리·착용 위치), 1-42 증상표(무선 드롭아웃: RF 경로·간섭·배터리); stage-audio.ts dropout",
    },
    {
      id: "sa2-06", area: "콘솔·마이크 운용", points: 7,
      prompt: "공연 전 안내 방송 중에는 배경음악(BGM) 채널이 자동으로 줄어들게 하려 합니다. 사이드체인(키) 입력이 있는 다이내믹 처리를 씁니다. BGM은 평소 −10 dB로 나가고, 줄이는 폭(range/depth)은 12 dB입니다.",
      blanks: [
        { kind: "choice", label: "다이내믹을 거는 채널", options: ["BGM 채널", "안내 방송 마이크 채널", "메인 마스터"], answer: [0] },
        { kind: "choice", label: "키(사이드체인) 소스", options: ["BGM 채널 자신", "안내 방송 마이크", "메인 L/R 출력"], answer: [1] },
        { kind: "number", label: "방송 중 BGM 레벨", answer: -22, abs: 0, unit: "dB" },
      ],
      explanation: "줄어들 대상인 BGM 채널에 처리를 걸고, 검출(키)은 안내 마이크 신호로 받아요. 마이크 소리가 문턱(threshold)을 넘으면 BGM이 range만큼 내려가 −10 − 12 = −22 dB가 되고, 말이 끝나면 release 시간에 따라 돌아와요. 문턱은 실제 말소리에는 확실히 작동하고 무대 잡음에는 작동하지 않도록 리허설에서 맞춰요.",
      basis: "official-stage-audio-1 CORE 1-38(사이드체인 검출 경로·외부 key·depth), official-stage-audio-2 CORE 1-38(Threshold·Attack/Release); 계산 −10−12",
    },
    {
      id: "sa2-07", area: "콘솔·마이크 운용", points: 7,
      prompt: "보컬리스트가 스테레오 인이어 믹스를 요청합니다. '내 목소리는 가운데, 기타는 왼쪽, 메인 믹스를 만지는 페이더 조작과는 상관없이' 들리기를 원합니다.",
      blanks: [
        { kind: "choice", label: "AUX 전송 지점", options: ["프리 페이더(pre)", "포스트 페이더(post)"], answer: [0] },
        { kind: "choice", label: "기타 채널의 인이어 버스 팬", options: ["왼쪽(L)", "가운데(C)", "오른쪽(R)"], answer: [0] },
        { kind: "choice", label: "pre로 보내도 인이어에 영향을 주는 조작", options: ["입력(프리앰프) 게인 변경", "메인 페이더 이동", "메인 버스 EQ 변경"], answer: [0] },
      ],
      explanation: "모니터 전송은 객석용 페이더 조작과 따로 움직이도록 프리 페이더로 보내요. 스테레오 버스에서는 채널마다 팬을 따로 정해 기타를 왼쪽에 둬요. 다만 입력 게인은 모든 분기보다 앞에 있어 바꾸면 인이어·녹음까지 함께 달라지고, 프리 전송도 뮤트·처리 탭 설정에 따라 영향을 받을 수 있어 장비의 전송 지점을 확인해요. 청력 보호를 위해 인이어 레벨은 필요한 만큼만 둬요.",
      basis: "official-stage-audio-2 CORE 1-36(모니터 send pre, 뮤트·처리 탭까지 항상 독립은 아님), official-stage-audio-1 CORE 1-40·1-51(pre라도 입력 게인 변화 전달, 인이어 청력 보호)",
    },
    {
      id: "sa2-08", area: "콘솔·마이크 운용", points: 7, showWork: true,
      prompt: "스네어 근접 마이크와 드럼 오버헤드 마이크까지의 경로 차이가 0.686 m입니다. 음속 343 m/s, 샘플레이트 48 kHz일 때, 두 채널의 도착 시간을 맞추려면 어느 채널에 얼마의 지연을 줘야 할까요?",
      blanks: [
        { kind: "choice", label: "지연을 줄 채널", options: ["스네어 근접 마이크", "오버헤드 마이크"], answer: [0] },
        { kind: "number", label: "지연 시간", answer: 2, abs: 0.02, unit: "ms" },
        { kind: "number", label: "표본 수", answer: 96, abs: 1, unit: "샘플" },
      ],
      explanation: "Δt = 0.686 ÷ 343 = 0.002 s = 2.00 ms이고, 48 kHz에서 1 ms는 48표본이니 2 ms는 96표본이에요. 먼저 도착하는 근접 마이크를 늦춰 오버헤드와 맞춰요. 계산값은 출발점이고, 실제로는 두 채널을 합쳐 들으며 음색과 극성을 함께 확인해요.",
      basis: "official-stage-audio-2 CORE 1-5(Δt=Δr/c), 1-26(48 kHz에서 1 ms=48표본), 1-30(다중 마이크 도착 차·콤필터)",
    },
    {
      id: "sa2-09", area: "네트워크·결선", points: 7,
      prompt: "디지털 오디오 네트워크 구성 세 가지입니다. 물음에 답하세요.",
      scene: { svg: SCENE_NETWORK, alt: "세 개의 패널. ①은 스위치 하나에 콘솔과 박스1~3이 각각 직접 연결, ②는 콘솔-박스1-박스2-박스3이 한 줄로 이어짐, ③은 스위치 P와 스위치 S가 있고 콘솔·박스1·박스2의 1번 포트(실선)는 P에, 2번 포트(점선)는 S에 연결됨", caption: "장면: 네트워크 구성 ①~③" },
      blanks: [
        { kind: "choice", label: "가운데 장비 하나가 꺼지면 그 뒤 장비까지 끊기는 구성", options: ["①", "②", "③"], answer: [1] },
        { kind: "choice", label: "주(primary)·보조(secondary) 이중화 구성", options: ["①", "②", "③"], answer: [2] },
        { kind: "choice", label: "③의 스위치 P와 S를 케이블로 서로 이을까요?", options: ["잇지 않고 두 네트워크를 분리해 둔다", "이어서 하나의 네트워크로 만든다"], answer: [0] },
      ],
      explanation: "②처럼 장비를 차례로 이으면 중간 장비가 꺼질 때 뒤쪽이 모두 끊겨요. 이때 2번 포트는 다음 장비 연결(스위치 모드)에 쓰여 이중화에 쓸 수 없어요. ③은 같은 미디어를 서로 분리된 두 네트워크로 동시에 보내는 이중화라서 P와 S를 잇지 않아요. ①은 각 장비가 스위치에 직접 연결돼 장비 하나의 고장이 다른 장비에 번지지 않지만 스위치 자체는 예비가 없어요. 실제 포트 모드와 지원 여부는 장비 지침을 확인해요.",
      basis: "official-stage-audio-1 CORE 1-45(primary/secondary 별도 두 네트워크, switched/redundant 포트 모드, secondary가 primary와 통신하는 구조 아님), official-stage-audio-2 CORE 1-26(같은 스위치 연결로 독립성 생기지 않음); 스타·데이지 체인 위상은 일반 네트워크 개념",
    },
    {
      id: "sa2-10", area: "네트워크·결선", points: 7,
      prompt: "콘솔의 오디오 네트워크 주소가 192.168.10.20, 서브넷 마스크가 255.255.255.0입니다. 같은 네트워크에 둘 스테이지박스에 고정 주소를 줍니다.",
      blanks: [
        { kind: "choice", label: "스테이지박스 IP", options: ["192.168.11.20", "192.168.10.20", "192.168.10.31", "192.168.10.255", "10.0.10.31"], answer: [2] },
        { kind: "text", label: "스테이지박스 서브넷 마스크", accept: ["255.255.255.0", "/24"] },
        { kind: "number", label: "이 서브넷에서 장비에 줄 수 있는 주소 수", answer: 254, abs: 0, unit: "개" },
      ],
      explanation: "마스크 255.255.255.0(/24)이면 앞 세 자리 192.168.10이 같아야 같은 네트워크예요. .20은 콘솔과 겹치고, .255는 브로드캐스트, .0은 네트워크 주소라 장비에 줄 수 없어 256 − 2 = 254개를 써요. 192.168.11.x나 10.x는 다른 네트워크예요. 주소가 맞아 장비가 목록에 보여도 오디오 채널 연결(구독)·클록은 따로 확인해요.",
      basis: "IPv4 주소·서브넷 규칙(RFC 791·RFC 950, /24의 네트워크·브로드캐스트 주소 제외); official-stage-audio-1 CORE 1-45(IP 접속과 오디오 구독은 별도), 1-52(발견 화면만으로 전송 정상 아님)",
    },
    {
      id: "sa2-11", area: "네트워크·결선", points: 7,
      prompt: "노트북의 3.5 mm 스테레오 헤드폰 출력을 콘솔의 두 마이크/라인 입력(XLR)으로 보내는 Y 케이블을 만듭니다.",
      blanks: [
        { kind: "choice", label: "L 쪽 XLR 2번 핀", options: ["Tip", "Ring", "Sleeve"], answer: [0] },
        { kind: "choice", label: "R 쪽 XLR 2번 핀", options: ["Tip", "Ring", "Sleeve"], answer: [1] },
        { kind: "choice", label: "두 XLR의 1번·3번 핀", options: ["Tip", "Ring", "Sleeve"], answer: [2] },
        { kind: "choice", label: "콘솔 두 입력의 팬텀 전원", options: ["끈다", "켠다"], answer: [0] },
      ],
      explanation: "헤드폰용 3.5 mm TRS는 Tip 왼쪽, Ring 오른쪽, Sleeve 공통 귀환이에요. 그래서 L XLR 2번(양)에 Tip, R XLR 2번에 Ring을 잇고, 언밸런스로 받으므로 두 XLR의 1번과 3번은 Sleeve 공통에 묶어요. 노트북 출력은 팬텀 전원이 필요 없으니 두 입력의 팬텀을 끄고, 출력 레벨은 낮게 시작해 게인을 맞춰요. 실제 장비의 핀맵은 명세서로 확인해요.",
      basis: "official-stage-audio-2 CORE 1-18 표(XLR 1실드·2양·3음, TRS 헤드폰 T좌·R우·S공통), 1-27(팬텀은 2·3번 대칭 DC, 단자 모양만으로 전원 호환 판단 금지); official-stage-audio-3 CORE 1-16",
    },
    {
      id: "sa2-12", area: "레벨·시스템 계산", points: 7, showWork: true,
      prompt: "콘솔 출력의 공칭 동작 레벨이 +4 dBu(정현파), 최대 출력이 +24 dBu입니다. 디지털 미터는 −18 dBFS가 +4 dBu가 되도록 정렬했습니다.",
      blanks: [
        { kind: "number", label: "+4 dBu의 RMS 전압", answer: 1.228, abs: 0.005, unit: "V" },
        { kind: "number", label: "그 정현파의 피크 전압", answer: 1.737, abs: 0.005, unit: "V" },
        { kind: "number", label: "헤드룸", answer: 20, abs: 0, unit: "dB" },
        { kind: "number", label: "0 dBFS에 해당하는 레벨", answer: 22, abs: 0, unit: "dBu" },
      ],
      explanation: "V = 0.775 × 10^(4/20) ≈ 1.228 V(RMS), 정현파 피크는 RMS × √2 ≈ 1.737 V예요. 헤드룸은 같은 기준끼리 +24 − (+4) = 20 dB, 0 dBFS는 −18 dBFS보다 18 dB 위라 +4 + 18 = +22 dBu예요. 음악은 정현파보다 피크가 커서 √2 관계를 그대로 쓰지 않고, dBFS와 dBu의 대응은 장비 정렬값에 따라 달라요.",
      basis: "official-stage-audio-2 CORE 1-19(+4 dBu≈1.228 V, 헤드룸=최대−공칭, −18 dBFS 정렬 예제), 1-6(정현파 rms=peak/√2, 음악에 고정 적용 금지)",
    },
    {
      id: "sa2-13", area: "콘솔·마이크 운용", points: 7,
      prompt: "합창을 MS 방식으로 스테레오 수음합니다. Mid는 합창 정면을 향한 카디오이드이고, 디코딩은 L = M + S, R = M − S입니다.",
      blanks: [
        { kind: "choice", label: "Side 마이크의 지향성", options: ["양지향성(8자형)", "카디오이드", "무지향성", "슈퍼카디오이드"], answer: [0] },
        { kind: "choice", label: "Side의 앞(+) 면이 향할 방향", options: ["왼쪽 측면", "합창 정면", "오른쪽 측면", "천장"], answer: [0] },
        { kind: "choice", label: "디코딩 뒤 L+R로 합치면 남는 성분", options: ["Mid만", "Side만", "Mid와 Side 모두"], answer: [0] },
        { kind: "choice", label: "Side 레벨을 올리면", options: ["스테레오 폭이 넓어진다", "모노 합의 레벨이 커진다", "저음만 커진다"], answer: [0] },
      ],
      explanation: "Side는 측면을 향한 8자형이에요. L = M + S가 되려면 Side의 앞(+) 면이 왼쪽을 향해야 하고, 방향이나 극성이 바뀌면 좌우가 뒤집혀요. L + R = 2M이라 모노 합에서는 Side가 상쇄되어 모노 호환이 좋고, Side 비중을 바꾸면 폭이 달라져요. 콘솔에서는 Side를 두 채널로 나눠 한쪽 극성을 바꾸는 방식으로 디코딩할 수 있어요.",
      basis: "official-stage-audio-2 CORE 1-31(MS: Mid와 측면 8자형 Side, L=M+S·R=M−S, 모노 합 2M, Side 비중=폭), official-stage-audio-1 CORE 1-29(Side 방향·극성 바뀌면 좌우 바뀜), 1-28(8자형 앞뒤 부호 반대)",
    },
    {
      id: "sa2-14", area: "레벨·시스템 계산", points: 7, showWork: true,
      prompt: "앰프 한 채널은 최소 4 Ω 부하까지 허용합니다. 공칭 8 Ω 스피커를 연결하려 합니다(공칭값을 순저항으로 본 기초 계산).",
      blanks: [
        { kind: "number", label: "8 Ω 3대 병렬의 합성 임피던스", answer: 2.667, abs: 0.01, unit: "Ω" },
        { kind: "choice", label: "3대 병렬을 이 채널에 연결해도 될까요?", options: ["안 된다", "된다"], answer: [0] },
        { kind: "number", label: "2대 병렬, 출력 40 Vrms일 때 스피커 1대의 전력", answer: 200, abs: 0.5, unit: "W" },
      ],
      explanation: "같은 R의 n개 병렬은 R/n이라 8 ÷ 3 ≈ 2.67 Ω으로 허용 최소 4 Ω보다 낮아 연결하지 않아요. 2대 병렬은 4 Ω이고 각 스피커에는 같은 40 V가 걸려 P = V²/R = 1600 ÷ 8 = 200 W예요. 실제 스피커 임피던스는 주파수에 따라 공칭보다 낮아질 수 있어 제조사 허용 부하와 정격을 함께 확인해요.",
      basis: "official-stage-audio-2 CORE 1-16(R/n, 병렬은 같은 전압, 공칭은 기본 모델), 1-45(P=V²/R 순저항, 제조사 허용 조건)",
    },
    {
      id: "sa2-15", area: "레벨·시스템 계산", points: 7, showWork: true,
      prompt: "노트북과 오디오 인터페이스로 스피커를 측정합니다. 샘플레이트 48 kHz, FFT 크기 8192로 설정했습니다.",
      blanks: [
        { kind: "number", label: "FFT 빈 간격", answer: 5.859, abs: 0.01, unit: "Hz" },
        { kind: "number", label: "한 프레임의 시간 길이", answer: 170.67, abs: 0.1, unit: "ms" },
        { kind: "choice", label: "전달함수 측정에서 맞춘 '측정 지연 보상'값은", options: ["분석기 안에서 기준과 측정 신호를 비교하려고 맞춘 값이다", "스피커 프로세서에 그대로 넣을 출력 지연값이다"], answer: [0] },
      ],
      explanation: "빈 간격 Δf = fs/N = 48000 ÷ 8192 ≈ 5.86 Hz, 프레임 길이 T = N/fs = 8192 ÷ 48000 ≈ 170.67 ms예요. FFT를 키우면 저음을 더 촘촘히 보지만 더 긴 시간이 필요해요. 측정 지연 보상은 해석을 위한 정렬일 뿐 실제 스피커 출력에 지연을 더하는 조작과 달라요. 낮은 코히어런스 구간에는 바로 EQ를 맞추지 않아요.",
      basis: "official-stage-audio-1 CORE 1-47(48 kHz·N=8192 Δf≈5.86 Hz, T≈170.67 ms), official-stage-audio-2 CORE 1-48(fs/N·N/fs, 측정 지연 보상은 출력 지연과 구분)",
    },
  ],
};
