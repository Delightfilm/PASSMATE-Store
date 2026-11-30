# 실기 탭 · 지게차운전기능사 코스운전 시뮬레이션

작성: 2026-12-01 (Asia/Seoul)

## 화면과 주소

- CBT 종목 페이지의 `#practical` 탭: `lib/practical-guides.ts`에 실기 안내가 있는 종목에만 보인다. 지금은 지게차운전기능사 하나다.
- 시뮬레이션: `/cbt/<종목>/practical/course/?mode=practice|exam&segment=<구간>`. 개인 연습 화면이므로 `noindex`이고 사이트맵에 넣지 않는다. 사이트 헤더·푸터·서비스 전환을 숨긴다.
- PC(`min-width: 1024px` + `pointer: fine` + WebGL2): 3D 시험장. 시작 화면에서 2D 평면도로 바꿀 수 있고, 선택은 `localStorage passmate:practical:forklift:view`에 남는다.
- 휴대폰·태블릿과 WebGL2가 없는 PC: 2D 평면도. three.js는 3D를 고른 PC에서만 동적 import로 내려받는다.

## 근거와 한계

- 코스 치수·작업 순서·실격 18항목은 Q-Net 지게차운전기능사 공개문제(2025-12-22 게시)를 기준으로 직접 다시 만든 것이다. 공개문제 원문·도면을 복제하지 않는다. 도면의 치수 단위 D는 1.2m로 가정했다.
- 실격 18항목 중 16항목을 자동 판정한다. 엔진 정지와 안전사고 우려 판단은 시뮬레이션하지 않으며 화면에 그 사실을 표시한다.
- 엔진·토크컨버터·인칭·유압·파워 스티어링은 학습용 물리 모델이다. 특정 제조사 장비의 실제 사양이 아니다.
- 기록은 브라우저 `localStorage`에만 저장하며 서버·Supabase로 보내지 않는다.

## 파일

- 엔진(순수 TS): `lib/practical/forklift-course.ts`, `forklift-powertrain.ts`, `forklift-sim.ts`
- 2D: `components/practical/forklift-simulator.tsx`, `forklift-draw.ts`
- 3D(PC): `components/practical/forklift-simulator-3d.tsx`, `forklift-3d/scene.ts`, `forklift-3d/textures.ts`
- 전환: `components/practical/forklift-simulator-switch.tsx`
- 스타일: `app/practical.css`
- 검사: `npm run check:practical` (`scripts/test-forklift-sim.mjs`, `scripts/test-practical-guides.mjs`, 자동 주행 전진·후진 코스 실격 0 포함)
