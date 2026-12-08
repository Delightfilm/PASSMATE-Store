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
      id: "sa2-01", area: "청음 진단", points: 2,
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
      id: "sa2-02", area: "청음 진단", points: 2,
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
      id: "sa2-03", area: "청음 진단", points: 2,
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
      id: "sa2-04", area: "청음 진단", points: 2,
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
      id: "sa2-05", area: "청음 진단", points: 2,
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
      id: "sa2-06", area: "콘솔·마이크 운용", points: 3,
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
      id: "sa2-07", area: "콘솔·마이크 운용", points: 3,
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
      id: "sa2-08", area: "콘솔·마이크 운용", points: 4, showWork: true,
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
      id: "sa2-09", area: "네트워크·결선", points: 4,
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
      id: "sa2-10", area: "네트워크·결선", points: 3,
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
      id: "sa2-11", area: "네트워크·결선", points: 3,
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
      id: "sa2-12", area: "레벨·시스템 계산", points: 4, showWork: true,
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
      id: "sa2-13", area: "콘솔·마이크 운용", points: 4,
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
      id: "sa2-14", area: "레벨·시스템 계산", points: 4, showWork: true,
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
      id: "sa2-15", area: "레벨·시스템 계산", points: 4, showWork: true,
      prompt: "노트북과 오디오 인터페이스로 스피커를 측정합니다. 샘플레이트 48 kHz, FFT 크기 8192로 설정했습니다.",
      blanks: [
        { kind: "number", label: "FFT 빈 간격", answer: 5.859, abs: 0.01, unit: "Hz" },
        { kind: "number", label: "한 프레임의 시간 길이", answer: 170.67, abs: 0.1, unit: "ms" },
        { kind: "choice", label: "전달함수 측정에서 맞춘 '측정 지연 보상'값은", options: ["분석기 안에서 기준과 측정 신호를 비교하려고 맞춘 값이다", "스피커 프로세서에 그대로 넣을 출력 지연값이다"], answer: [0] },
      ],
      explanation: "빈 간격 Δf = fs/N = 48000 ÷ 8192 ≈ 5.86 Hz, 프레임 길이 T = N/fs = 8192 ÷ 48000 ≈ 170.67 ms예요. FFT를 키우면 저음을 더 촘촘히 보지만 더 긴 시간이 필요해요. 측정 지연 보상은 해석을 위한 정렬일 뿐 실제 스피커 출력에 지연을 더하는 조작과 달라요. 낮은 코히어런스 구간에는 바로 EQ를 맞추지 않아요.",
      basis: "official-stage-audio-1 CORE 1-47(48 kHz·N=8192 Δf≈5.86 Hz, T≈170.67 ms), official-stage-audio-2 CORE 1-48(fs/N·N/fs, 측정 지연 보상은 출력 지연과 구분)",
    },
    {
      id: "sa2-16", area: "청음 진단", points: 2,
      prompt: "같은 보컬을 두 마이크로 받아 합친 소리입니다. 한 마이크만 쓴 소리(A)와 비교해 B에서 생긴 문제와 그 원인을 고르세요.",
      audio: { clips: [{ label: "A 한 마이크", source: { type: "music" } }, { label: "B 두 마이크 합산", source: { type: "music" }, fx: [{ type: "comb", ms: 2 }] }] },
      blanks: [
        { kind: "choice", label: "문제", options: ["극성 반전", "험", "디스토션(클리핑)", "콤필터링", "게이트 과다"], answer: [3] },
        { kind: "choice", label: "원인", options: ["전원 접지 루프", "입력 과부하", "같은 소리가 서로 다른 시간에 도착해 합쳐짐", "무선 수신 끊김"], answer: [2] },
      ],
      explanation: "일정한 간격으로 패인 대역이 생겨 속이 빈 듯 '통 속' 소리가 나는 콤필터링이에요. 같은 음원이 경로 차 때문에 다른 시간에 두 마이크로 들어와 합쳐질 때 생겨요. 한 마이크씩 먼저 듣고, 합친 소리의 시간차·극성·레벨을 확인해요. 극성 반전만으로 전 대역의 시간차는 풀리지 않아요.",
      basis: "official-stage-audio-2 CORE 1-30(다중 마이크 도착 차·콤필터), 1-33(한 음원부터 듣고 합산 음색·극성·시간차 확인), 1-2(극성은 시간 이동 아님); stage-audio.ts comb",
    },
    {
      id: "sa2-17", area: "청음 진단", points: 2,
      prompt: "공연 중 객석 스피커에서 나는 소리입니다. 정상(A)과 비교해 B에서 생긴 문제와, 문제가 생긴 주파수에 가장 가까운 것을 고르세요.",
      audio: { clips: [{ label: "A 정상", source: { type: "music" } }, { label: "B 문제", source: { type: "music" }, fx: [{ type: "feedback", freq: 1000 }] }] },
      blanks: [
        { kind: "choice", label: "문제", options: ["험", "콤필터링", "피드백", "RF 드롭아웃", "게이트 과다"], answer: [2] },
        { kind: "choice", label: "주파수", options: ["250Hz", "500Hz", "1kHz", "2kHz", "4kHz"], answer: [2] },
      ],
      explanation: "1 kHz 부근의 한 음이 점점 커지며 울리는 피드백이에요. 그 주파수에서 순환 이득과 위상 조건이 맞아 재생음이 다시 마이크로 들어가 커진 것이에요. 열린 마이크 수를 줄이고, 마이크와 스피커의 방향·영점·경로를 먼저 조정하며, EQ는 문제 대역만 좁게 제한적으로 써요. 전 대역을 크게 깎으면 음색과 명료도가 손상돼요.",
      basis: "official-stage-audio-2 CORE 1-34 표(피드백=특정 주파수 순환 이득·위상, 열린 마이크 수, 경로 조정, 문제 대역의 제한적 EQ·전 대역 과도한 삭감 금지)",
    },
    {
      id: "sa2-18", area: "청음 진단", points: 2,
      prompt: "원음(A)과 비교해 B에 걸린 효과를 고르세요.",
      audio: { clips: [{ label: "A 원음", source: { type: "pluck" } }, { label: "B 효과", source: { type: "pluck" }, fx: [{ type: "chorus" }] }] },
      blanks: [{ kind: "choice", label: "걸린 효과", options: ["딜레이", "리버브", "코러스", "플랜저"], answer: [2] }],
      explanation: "코러스예요. 조금씩 변하는 지연 신호를 원음과 섞어 여러 소리가 함께 나는 듯 넓고 부드럽게 들려요. 지연이 아주 짧아 '쉬익' 하는 금속성 간섭이 움직이면 플랜저, 또렷하게 되풀이되면 딜레이, 반사가 쌓이며 사라지면 리버브예요.",
      basis: "official-stage-audio-2 CORE 1-39 표(Chorus 변조 지연·혼합으로 여러 소리 인상, Flanger 짧고 변하는 지연과 원음 합산, Delay 반복, Reverb 반사 밀도·감쇠)",
    },
    {
      id: "sa2-19", area: "레벨·시스템 계산", points: 3, showWork: true,
      prompt: "음속을 344 m/s로 할 때 500 Hz 소리의 파장과 주기를 구하세요.",
      blanks: [
        { kind: "number", label: "파장", answer: 0.688, tolerance: 0.01, unit: "m" },
        { kind: "number", label: "주기", answer: 2, abs: 0.01, unit: "ms" },
      ],
      explanation: "λ = c/f = 344 ÷ 500 = 0.688 m(68.8 cm), T = 1/f = 1 ÷ 500 = 0.002 s = 2 ms예요. 같은 매질에서 주파수가 2배가 되면 파장은 절반이 되고 음속은 그대로예요.",
      basis: "official-stage-audio-2 CORE 1-1 표·예제(λ=c/f, T=1/f, 344m/s·1kHz→0.344m, 250Hz→4ms, 주파수2배→파장1/2)",
    },
    {
      id: "sa2-20", area: "레벨·시스템 계산", points: 4, showWork: true,
      prompt: "서로 무관한(비상관) 두 음원을 같은 측정점에서 잽니다. (1) 80 dB와 80 dB, (2) 80 dB와 70 dB를 함께 틀었을 때의 합산 레벨을 구하세요.",
      blanks: [
        { kind: "number", label: "80 + 80", answer: 83.01, abs: 0.05, unit: "dB" },
        { kind: "number", label: "80 + 70", answer: 80.41, abs: 0.05, unit: "dB" },
      ],
      explanation: "비상관 음원은 에너지로 더해요: LΣ = 10 log₁₀(Σ10^(Li/10)). 80 + 80은 10 log₁₀(2 × 10⁸) ≈ 83.01 dB(한 개보다 +3.01 dB), 80 + 70은 10 log₁₀(1.1 × 10⁸) ≈ 80.41 dB로 큰 쪽에 가까워요. 160 dB처럼 숫자를 그냥 더하지 않고, 같은 신호·동위상일 때의 +6 dB와도 구별해요.",
      basis: "official-stage-audio-2 CORE 1-4 표·예제(비상관 에너지 합 10log(Σ10^(L/10)), 70+70→73.01, 70+60→70.41, 동위상 +6.02와 구별)",
    },
    {
      id: "sa2-21", area: "레벨·시스템 계산", points: 4, showWork: true,
      prompt: "어느 객석 위치에서 직접음이 76 dB, 비상관 잔향음이 76 dB입니다. (1) 이 위치의 총 레벨을 구하고, (2) 거리가 2배인 곳에서 직접음만 약 6.02 dB 줄고 잔향음은 그대로라는 모델로 직접음과 총 레벨을 구하세요.",
      blanks: [
        { kind: "number", label: "현재 총 레벨", answer: 79.01, abs: 0.05, unit: "dB" },
        { kind: "number", label: "2배 거리 직접음", answer: 69.98, abs: 0.05, unit: "dB" },
        { kind: "number", label: "2배 거리 총 레벨", answer: 76.97, abs: 0.05, unit: "dB" },
      ],
      explanation: "직접음과 잔향음이 같아지는 이 위치가 임계거리예요. 총 레벨 = 76 + 3.01 ≈ 79.01 dB. 거리 2배에서 직접음은 76 − 6.02 = 69.98 dB, 총 레벨은 10 log₁₀(10^6.998 + 10^7.6) ≈ 76.97 dB로 잔향음에 가까워져요. 잔향 레벨이 일정하다는 모델 가정이고, 실제 임계거리는 지향성·흡음·대역에 따라 달라요.",
      basis: "official-stage-audio-2 CORE 1-9 표·예제(임계거리=직접·잔향 평균 에너지 같은 거리, 직접80·잔향80→83.01, 거리2배 직접73.98·총80.97, 잔향 일정 모델 가정)",
    },
    {
      id: "sa2-22", area: "레벨·시스템 계산", points: 4, showWork: true,
      prompt: "벽이 단단한 빈 직육면체 연습실의 길이 Lx = 6 m, 폭 Ly = 4 m입니다. 음속 344 m/s로 (1) 지수 (1,0,0), (2) (2,0,0), (3) (1,1,0) 모드 주파수를 구하세요.",
      blanks: [
        { kind: "number", label: "(1,0,0)", answer: 28.67, tolerance: 0.01, unit: "Hz" },
        { kind: "number", label: "(2,0,0)", answer: 57.33, tolerance: 0.01, unit: "Hz" },
        { kind: "number", label: "(1,1,0)", answer: 51.68, tolerance: 0.01, unit: "Hz" },
      ],
      explanation: "f = (c/2)√[(nx/Lx)² + (ny/Ly)² + (nz/Lz)²]이에요. (1,0,0)은 344 ÷ (2 × 6) ≈ 28.67 Hz, (2,0,0)은 그 2배인 약 57.33 Hz로 마주 보는 두 면이 만드는 축 모드예요. (1,1,0)은 172 × √[(1/6)² + (1/4)²] ≈ 51.68 Hz로 네 면이 관여하는 접선 모드예요. 같은 모드라도 객석 위치마다 음압 분포가 달라요.",
      basis: "official-stage-audio-2 CORE 1-12 표·예제(직육면체 모드식, Lx5m→34.4Hz·68.8Hz, (1,1,0) 접선 모드, 축=2면·접선=4면, 위치별 분포 다름)",
    },
    {
      id: "sa2-23", area: "레벨·시스템 계산", points: 4, showWork: true,
      prompt: "공연장 임펄스응답을 분석했습니다. (1) 처음 10 dB가 감쇠하는 데 0.25 s가 걸렸을 때 EDT, (2) T30 구간(−5~−35 dB)에 0.75 s가 걸렸을 때 T30, (3) 80 ms 이전 에너지가 이후 에너지의 2배일 때 C80을 구하세요. (직선 감쇠 가정)",
      blanks: [
        { kind: "number", label: "EDT", answer: 1.5, abs: 0.01, unit: "s" },
        { kind: "number", label: "T30", answer: 1.5, abs: 0.01, unit: "s" },
        { kind: "number", label: "C80", answer: 3.01, abs: 0.05, unit: "dB" },
      ],
      explanation: "EDT는 처음 10 dB 기울기를 60 dB로 환산해 0.25 × 6 = 1.5 s, T30은 30 dB 구간 시간의 2배라 0.75 × 2 = 1.5 s예요. C80 = 10 log₁₀(초기/후기) = 10 log₁₀2 ≈ +3.01 dB예요. 10 dB 소요시간 자체를 EDT로 읽지 않고, C80과 D50은 분모가 달라 서로 바로 바꾸지 않아요.",
      basis: "official-stage-audio-2 CORE 1-13 표·예제(EDT 0~−10dB→60dB 환산, T30 구간시간×2, C80=10log(E0~80/E80이후), 초기=후기2배→+3.01dB, D50과 구별)",
    },
    {
      id: "sa2-24", area: "네트워크·결선", points: 4, showWork: true,
      prompt: "96 kHz·20비트로 변환하는 이상적인 변환기가 있습니다. (1) 나이퀴스트 경계, (2) 표본 간격, (3) 코드 단계 수, (4) 전체범위 정현파의 이상 SNR(6.02N + 1.76 dB)을 구하세요.",
      blanks: [
        { kind: "number", label: "나이퀴스트 경계", answer: 48, abs: 0.01, unit: "kHz" },
        { kind: "number", label: "표본 간격", answer: 10.42, tolerance: 0.01, unit: "μs" },
        { kind: "number", label: "단계 수", answer: 1048576, abs: 0 },
        { kind: "number", label: "이상 SNR", answer: 122.16, abs: 0.05, unit: "dB" },
      ],
      explanation: "경계 = fs/2 = 48 kHz, Ts = 1/fs = 1 ÷ 96000 ≈ 10.42 μs예요. 단계 수 = 2²⁰ = 1,048,576, 이상 SNR ≈ 6.02 × 20 + 1.76 = 122.16 dB예요. 표본화 주파수(시간)와 비트 깊이(크기)는 서로 다른 축이고, 이상 SNR은 실제 변환기 잡음 성능이 아니에요.",
      basis: "official-stage-audio-2 CORE 1-21 표·예제(경계 fs/2, Ts=1/fs, fs48kHz→24kHz·20.83μs) / 1-22 표·예제(2^N, 이상 SNR 약6.02N+1.76dB, 16비트 98.08·24비트 146.24)",
    },
    {
      id: "sa2-25", area: "네트워크·결선", points: 4, showWork: true,
      prompt: "44.1 kHz·16비트·2채널 PCM으로 5분을 녹음합니다. 비트율, 바이트율, 원시 데이터 크기(MB, 1 MB = 10⁶ B, 헤더 제외)를 구하세요.",
      blanks: [
        { kind: "number", label: "비트율", answer: 1411200, tolerance: 0.001, unit: "bit/s" },
        { kind: "number", label: "바이트율", answer: 176400, tolerance: 0.001, unit: "B/s" },
        { kind: "number", label: "크기", answer: 52.92, tolerance: 0.005, unit: "MB" },
      ],
      explanation: "비트율 = 44100 × 16 × 2 = 1,411,200 bit/s, 바이트율은 ÷8 = 176,400 B/s(블록 4 B × 44100)예요. 5분 = 300 s라 176,400 × 300 = 52,920,000 B = 52.92 MB예요. 비트(b)와 바이트(B), MB와 MiB를 구별하고 헤더는 따로예요.",
      basis: "official-stage-audio-2 CORE 1-24 표·예제(PCM 비트율=fs×채널×저장비트, 44.1kHz·16비트·2ch→1411200bit/s·176400B/s, 1MB=10^6B, 헤더 제외)",
    },
    {
      id: "sa2-26", area: "콘솔·마이크 운용", points: 4, showWork: true,
      prompt: "가상의 마이크 사양이 감도 20 mV/Pa, 최대 SPL 132 dB, 등가 자체잡음 18 dB입니다(같은 가중·왜율 조건). (1) 감도를 dBV/Pa로, (2) 입력 0.5 Pa일 때 출력 전압, (3) 두 경계 사이의 범위를 구하세요.",
      blanks: [
        { kind: "number", label: "감도", answer: -33.98, abs: 0.05, unit: "dBV/Pa" },
        { kind: "number", label: "출력 전압", answer: 10, abs: 0.05, unit: "mVrms" },
        { kind: "number", label: "범위", answer: 114, abs: 0, unit: "dB" },
      ],
      explanation: "20 mV/Pa = 0.02 V/Pa → 20 log₁₀0.02 ≈ −33.98 dBV/Pa. 출력 = 20 mV/Pa × 0.5 Pa = 10 mVrms(선형·정한 부하 가정). 범위 = 132 − 18 = 114 dB예요. 제조사마다 가중·왜율 조건이 다르면 이런 단순 비교는 주의해요.",
      basis: "official-stage-audio-2 CORE 1-29 표·예제(감도 dBV/Pa=1V 기준, 10mV/Pa→−40dBV/Pa, 0.2Pa→2mVrms, 최대130·잡음20→범위110, 조건 다르면 단순비교 주의)",
    },
    {
      id: "sa2-27", area: "콘솔·마이크 운용", points: 3,
      prompt: "모니터 스피커를 마이크의 이상적인 영점 방향에 두려 합니다. 각 지향성에서 영점이 있는 방향(정면 0° 기준)을 고르세요.",
      blanks: [
        { kind: "choice", label: "카디오이드", options: ["90°·270°(측면)", "180°(정후면)", "영점 없음"], answer: [1] },
        { kind: "choice", label: "8자형(양지향성)", options: ["90°·270°(측면)", "180°(정후면)", "영점 없음"], answer: [0] },
        { kind: "choice", label: "무지향성 압력형", options: ["90°·270°(측면)", "180°(정후면)", "영점 없음"], answer: [2] },
      ],
      explanation: "이상적인 카디오이드는 정후면 180°, 8자형은 측면 90°·270°가 영점이고 뒤쪽 180°는 오히려 수음 영역이에요. 무지향성은 이상적으로 방향 응답이 고르죠. 슈퍼·하이퍼카디오이드는 후면 로브가 있어 정뒤가 영점이 아니니 실제 영점 방향을 확인해요. 지향성 하나가 피드백 제거를 보장하지는 않아요.",
      basis: "official-stage-audio-2 CORE 1-28 표(무지향 고름, 카디오이드 180° 영점, 8자형 90°·270° 영점·뒤는 수음, 슈퍼/하이퍼 후면 로브, 지향성 하나로 피드백 제거 보장 안 됨)",
    },
    {
      id: "sa2-28", area: "콘솔·마이크 운용", points: 3,
      prompt: "공연 운용 용어의 뜻을 고르세요.",
      blanks: [
        { kind: "choice", label: "Recall safe", options: ["콘솔 전체를 잠가 모든 조작을 막음", "특정 파라미터를 장면 호출 변경에서 제외", "녹음 파일을 처음부터 재생"], answer: [1] },
        { kind: "choice", label: "Full duplex 인터컴", options: ["동시에 말하고 들을 수 있음", "한 사람의 송화가 끝나야 다른 사람이 말함", "듣기만 가능"], answer: [0] },
        { kind: "choice", label: "장면 호출(recall)", options: ["현재 상태를 저장", "녹음 파일을 재생", "저장된 콘솔 설정을 적용"], answer: [2] },
      ],
      explanation: "Recall safe는 특정 호출에서 정한 항목만 변경되지 않게 빼 두는 기능이라 전체 잠금이나 모든 사고 방지로 보지 않아요. Full duplex는 동시에 말하고 듣는 통신이에요. 저장은 현재 상태를 보존하고, 호출은 저장 상태를 적용하는 것으로 파일 재생과 달라요.",
      basis: "official-stage-audio-2 CORE 1-41 표(장면 호출=저장 설정 적용, 저장과 호출 구분, Recall safe=특정 호출 변경에서 제외·전체 잠금 아님, Full duplex 동시 송수화)",
    },
    {
      id: "sa2-29", area: "레벨·시스템 계산", points: 4,
      prompt: "이상적인 4차 Linkwitz-Riley 크로스오버가 있습니다. (1) 교차 주파수에서 각 분기의 레벨, (2) 대역 밖 점근 기울기를 쓰고, (3) 교차 대역에 딥이 생겼을 때 필터를 바꾸기 전에 확인할 것을 서술하세요.",
      blanks: [
        { kind: "number", label: "교차점 각 분기", answer: -6, abs: 0.1, unit: "dB" },
        { kind: "number", label: "대역 밖 기울기", answer: 24, abs: 0, unit: "dB/oct" },
        { kind: "self", label: "먼저 확인할 것", model: "두 유닛(분기)의 시간차·음향 중심 경로와 극성, 같은 관측점에서 측정했는지 등 측정 조건을 확인한다." },
      ],
      explanation: "LR4는 교차점에서 각 분기가 −6 dB(진폭 약 0.501)라 같은 관측점에서 동상으로 합치면 약 1.002, 거의 0 dB가 돼요. 대역 밖 점근 기울기는 약 24 dB/oct예요. 시간차나 극성이 틀리면 교차 대역에 딥·봉우리가 생기므로 필터보다 경로·극성·측정 조건을 먼저 봐요.",
      basis: "official-stage-audio-2 CORE 1-44 표·예제(LR4 교차점 각 −6dB, 0.501 동상 합 약1.002 거의0dB, 4차 약24dB/oct, 시간차·극성 오류→딥·봉우리, 경로·측정 조건 먼저)",
    },
    {
      id: "sa2-30", area: "레벨·시스템 계산", points: 4, showWork: true,
      prompt: "한 관측점까지 메인 스피커의 경로는 27.52 m, 프런트필의 경로는 6.88 m입니다. 음속 344 m/s, 두 장치의 처리 지연은 같다고 할 때 각 경로 시간과 프런트필에 넣을 추가 지연을 구하세요.",
      blanks: [
        { kind: "number", label: "메인 경로 시간", answer: 80, abs: 0.1, unit: "ms" },
        { kind: "number", label: "필 경로 시간", answer: 20, abs: 0.1, unit: "ms" },
        { kind: "number", label: "필 추가 지연", answer: 60, abs: 0.1, unit: "ms" },
      ],
      explanation: "27.52 ÷ 344 = 0.080 s = 80 ms, 6.88 ÷ 344 = 0.020 s = 20 ms예요. 필에 80 − 20 = 60 ms를 더하면 이 관측점에서 도착이 맞아요. 다른 좌석에서는 경로 차가 달라지므로 겹침 구역의 여러 관측점을 확인해요.",
      basis: "official-stage-audio-2 CORE 1-46 표·예제(메인34.4m·필3.44m→100·10ms, 필 추가 90ms, 기기 처리 지연 같고 추가 우선순위 지연0, 겹침 구역 관측점 변화)",
    },
    {
      id: "sa2-31", area: "네트워크·결선", points: 3,
      prompt: "콘솔에 외부 처리 장치를 연결하는 두 방식의 신호 흐름을 고르세요.",
      blanks: [
        { kind: "choice", label: "인서트", options: ["주 경로의 특정 지점에 처리를 끼워 넣음", "원 신호에서 분기해 처리한 뒤 별도 경로로 합산"], answer: [0] },
        { kind: "choice", label: "센드·리턴", options: ["주 경로의 특정 지점에 처리를 끼워 넣음", "원 신호에서 분기해 처리한 뒤 별도 경로로 합산"], answer: [1] },
        { kind: "choice", label: "출력단을 같은 버스 입력으로 잘못 패치하면", options: ["자동으로 레벨이 맞춰짐", "의도하지 않은 순환", "녹음 경로만 바뀜"], answer: [1] },
      ],
      explanation: "인서트는 한 경로 안에 장치를 끼워 넣고, 센드·리턴은 원 신호에서 갈라 보낸 뒤 처리된 소리를 따로 돌려받아 합쳐요. 출력을 입력으로 잘못 이으면 의도하지 않은 순환이 생기므로 신호 방향과 버스 목적을 대조해요. 같은 TRS 단자라도 모양만으로 역할을 정하지 않아요.",
      basis: "official-stage-audio-2 CORE 1-40 표(인서트=주 경로 특정 지점 삽입, 센드·리턴=분기 후 별도 합산, 출력단→입력 잘못 패치=순환, 같은 TRS 단자 역할 확정 안 함)",
    },
  ],
};
