# 검색 노출 보강 — 2026-12-15

## 이미 되어 있는 것 (운영 확인)

- Google·네이버 소유 확인 메타태그, robots.txt(공개 허용, /api/·/admin/ 제외), sitemap.xml·sitemap.txt.
- 페이지별 title·description·canonical·OG, 비공개 화면 noindex, 준비 중 스토어 noindex.
- 실기 안내·학습 안내 페이지의 BreadcrumbList. 학습 안내가 없는 종목의 기본 안내(PR #107).

## 이 변경

- 홈: WebSite 구조화 데이터(name PASSMATE, alternateName 패스메이트). 검색 결과의 사이트 이름 후보가 된다.
- 종목 페이지(/cbt/<종목>/): BreadcrumbList(CBT 문제은행 > 종목).
- IndexNow 키 파일(`public/<key>.txt`)과 `scripts/indexnow-submit.mjs`. 네이버 서치어드바이저와 Bing이 IndexNow를 받는다. 스크립트는 기본이 미리보기이고 `--send`일 때만 전송한다. 전송은 승인 후 운영 배포 뒤에 한 번.

## 검색 도구에서 사람이 할 일

1. Bing Webmaster Tools: Google Search Console 가져오기로 사이트 추가.
2. 다음 웹마스터도구: 다음 검색 등록 후 PIN·인증키 발급. 받은 인증키는 robots.txt에 넣어야 하므로 코드 변경이 한 번 더 필요하다.
3. 네이버 서치어드바이저: 사이트맵 제출 상태, 수집 현황 확인.
4. og:image가 아직 없다. 공유 썸네일과 일부 검색 썸네일에 쓰이므로 대표 이미지를 정하면 추가한다.

## 미확인

- 구조화 데이터가 실제 검색 결과에 반영되는지는 검색엔진 판단이다. 배포 뒤 리치 결과 테스트와 URL 검사로 확인한다.
- 페이지 속도 측정은 이번 작업 환경에서 하지 못했다.
