# PyeongChang_Swiss_Tour — 에이전트 작업 가이드

안티그래비티(또는 다른 코딩 에이전트)가 이 프로젝트를 이어서 작업할 때 먼저 읽는 파일.

## 프로젝트
- 한림대 디자인씽킹 6조 「테무산 스위스」 텀과제의 **가상 여행사 웹사이트 "평스투어(PyeongS Travel)"**
- 컨셉: 스위스를 동결건조해서 옮겨놓은 평창. 저가 패키지 여행사 패러디. "스위스인 줄 알았는데 평창" 반전 → 진짜 평창 장점과 실제 교통 정보로 마무리
- 기획 근거·사용성 평가 계획: `PLAN.md`

## 디자인 원칙 (꼭 지킬 것)
- 레퍼런스는 **kiiikiii.kr** (키키 컴백 여행사 사이트). 2000년대 진짜 여행사 홈페이지를 **정색하고** 따라 하는 톤
  - 흰 배경, 큰 풍경 사진, 주황 광택 버튼(`.btn-orange`), 초록 알약 버튼(`.btn-green`), 신뢰 배지, 반사 효과 타이틀(`.reflect`), 회색 카드 + 그림자(`.card-shadow`)
  - 섹션 제목은 "검정 + **파랑 포인트 단어**" (`SectionTitle` 컴포넌트)
- **하지 말 것**: 네온/다크 테마, 그라데이션 블롭, 글래스모피즘, 이모지 남발 같은 "AI 웹사이트" 스타일
- B급은 디자인이 아니라 **문구**로: 진지한 여행사 말투 + 엉뚱한 내용
- 평창을 조롱하는 느낌이 나면 안 됨 (회의 결론)

## 스택
React 19 · TypeScript · Vite 6 · Tailwind v4 (`@tailwindcss/vite`) · motion · lucide-react
- `npm install` → `npm run dev` (포트 3000, host 0.0.0.0) → `npm run build`
- 색·폰트 토큰: `src/index.css`의 `@theme`

## 파일 구조
| 파일 | 내용 |
|---|---|
| `src/content.ts` | **모든 문구·데이터** (코스 `COURSES`, 시즌 한정 `SEASON_EXTRAS`, 홈쇼핑 `HOMESHOPPING`, 리뷰, 교통, 비교표). 문구 수정은 여기만 |
| `src/config.ts` | 팀원 결과물 링크 (아리 홈쇼핑 영상 `HOMESHOPPING_VIDEO_ID`, 도연 인스타, 은빈 전시 사이트, 평가 구글폼), 캐릭터 이미지 경로, 마스코트 표기 |
| `src/router.ts` | 라이브러리 없는 간단 라우팅 (`/`, `/tour/intro`, `/tour/master`). Vercel은 `vercel.json` rewrite |
| `src/components/HomeShopping.tsx` | 헤더 바로 아래 홈쇼핑 영상 섹션 (피그마 18:197) |
| `src/components/Hero.tsx` | 예매 카드 (코스 선택 포함, 피그마 3:73) |
| `src/components/Ticketing.tsx` | 티켓 컴포넌트(21:217) + 발권기 애니메이션 화면(21:313), PDF 저장·인스타 스토리 이미지 |
| `src/components/Shop.tsx` | 굿즈샵 목록 `/duty-free`(6:197), 굿즈 상세 `/duty-free/:id`(25:359), 굿즈 카드(2:39). 상품 데이터는 `content.ts`의 `GOODS` (임시값) |
| `src/cart.tsx` | 장바구니 context + localStorage, 헤더 장바구니 버튼, 오른쪽 드로어, 결제 완료(?) 영수증(25:520). **실제 결제 없음** |
| `src/components/SpotPage.tsx` | 투어 개별 페이지 `/spot/:id` (키키의 Start Tour 페이지). 데이터는 `content.ts`의 `TOURS` (코스 장소 기준 12개, 가이드 = 마스코트 평ㅊ양. 팀원 이름은 넣지 않음. 그 장소 사진이 없으면 근처 풍경 + `photoNote`로 "참고용" 표시) |
| `src/components/KakaoMap.tsx` | Map of PyeongSwiss 카카오맵 실제 지도 (코스별 핀·동선). 장소 목록은 `content.ts`의 `MAP_ROUTES` (`query` 비어 있으면 "장소 확정 전") |
| `src/components/CoursePage.tsx` | 코스 상세 페이지 (입문 20:166 / 정복 20:422) |
| `src/components/Tours.tsx` | 투어 코스 카드 섹션(19:197), Duty Free 배너, Tour Guides 슬라이드. 구버전 Schedule 캐러셀은 코드만 남기고 숨김 |
| `src/components/Rest.tsx` | Map, Partners, Travel Info(실제 교통+비교), Reviews, Polaroids, Footer |
| `src/components/GuideSheep.tsx` | 투어하는 평ㅊ양 (배경 없는 캐릭터 + 깃발 + 말풍선) |
| `src/components/Common.tsx` | SectionTitle, Logo, Pin, WeatherIcon, TrustBadges |
| `public/photos/` | 평창 실제 사진 (Wikimedia Commons, CC). 출처는 `src/credits.json` → 푸터에 자동 표기 |

## 규칙
- 교통·기온 등 **사실 정보는 지어내지 말 것**. 바꿀 때는 출처 확인 후 `content.ts`에 반영
- 사진 교체 시 같은 파일명으로 덮어쓰기. 새 CC 사진을 쓰면 `credits.json`에 출처 추가 (팀이 직접 찍은 사진이면 credits에서 해당 항목 삭제)
- 사람 리뷰는 실제 인터뷰 발췌만 사용 (가짜 사람 후기 금지). 웃긴 후기는 누가 봐도 사람이 아닌 리뷰어(양·사물·마스코트)만, "가상 후기 · 사람 아님" 표시 (`content.ts` REVIEWS의 kind). 면세점 상품평 `GOODS_REVIEWS`도 같은 규칙 (리뷰어 = 사물·동물, 판매자 답변 = 화난 평ㅊ양)
- 푸터의 "실존하지 않는 가상 여행사 · 실제 예약·결제 안 됨" 고지는 지우지 말 것. 단 사이트 문구에 "과제", "추후 안내", "준비 중" 같은 말은 쓰지 않음 (2026-11-30 결정)
- 교통 예매 버튼: KTX는 네이버 기차 조회(청량리→평창 선택된 채로 열림). 티머니 시외버스는 외부에서 구간을 미리 넣을 수 없어 "동서울 → 장평 선택" 안내만

## 남은 작업 (TODO)
- [x] 곤드레곤 캐릭터 삭제 (마스코트는 하나)
- [x] 마스코트 표기 확정: **평ㅊ양** (2026-11-23 성민 피드백) → `config.ts`의 `MASCOT_NAME`. 캐릭터 이미지 `public/characters/`
- [x] 아리 홈쇼핑 영상 유튜브 ID → `config.ts`의 `HOMESHOPPING_VIDEO_ID` (유튜브 공개 범위가 '일부 공개' 이상이어야 재생됨, 비공개면 안 나옴)
- [x] 피그마 반영 (홈쇼핑 영상, 투어 코스, 코스 상세, 코스 선택, 발권 애니메이션) — 피그마 https://www.figma.com/design/F172HJ7ss055cTetZwdlPh
- [x] 굿즈샵 (목록·상세·장바구니·영수증)
- [x] 카카오맵 실제 지도. 키는 Vercel 환경변수 `VITE_KAKAO_MAP_KEY` (로컬은 `.env.local`, 깃에 안 올림). 카카오 앱의 JavaScript SDK 도메인에 사이트 주소 등록돼 있어야 함
- [x] 숙소·치즈·배추 확정 (평창 스위스마을 / 바람마을 치즈체험장 / 대관령 수레마을)
- [x] 교통 시간표·요금 재확인 (2026-11-30 조회: KTX 청량리→평창 18,000원 1시간 10~22분 평일 14회·주말 15회 05:27~21:52 / 동서울→장평 전부 우등 17,800원 약 1시간 50분 하루 8회 06:40~20:20 / 발왕산 케이블카 정기휴장 매월 둘째·넷째 월요일)
- [x] 패키지 이동수단 = 왕복 전용 버스로 통일 (KTX·시외버스는 Travel Info "따로 가는 법")
- [x] 로고 `public/logo/`: 헤더·푸터·탑승권·가이드 액자 = **logo-sheep.png** (평ㅊ양 배지 + 평스투어 글자, 2026-12-12 시안 C 확정). 평ㅊ양 깃발·파비콘 = logo-icon. 예전 산 아이콘 버전 logo-horizontal / logo-full은 보관만. 캐릭터 원본이 작아(318×420) 인쇄용은 큰 원본 받아서 다시 만들어야 함
- [x] 팀명 쿠팡산 스위스 (구 테무산), 굿즈 가격은 원화로만 표시
- [x] 인스타 @pyeongs_tour (`config.ts` INSTAGRAM_ID, 2026-11 계정 변경. 예전 @donggyeol_pyeongchang은 없는 계정)
- [ ] 사용성 평가 구글폼 → `config.ts`의 `EVAL_FORM_URL` (넣으면 우측 하단 "평가하기" 버튼 생김, 비면 숨김)
- [ ] 여름 사진으로 교체 (지금 겨울 사진: samyangranch 풍차 언덕, skijump·alpensia 올림픽 레거시)
- [ ] 은빈 전시 사이트 → `config.ts`의 `EXHIBIT_SITE_URL`
- [ ] 굿즈 실제 가격 확정 → `content.ts`의 `GOODS` price
- [ ] 인스타 @pyeongs_tour 공개 계정으로 전환 (비공개면 사이트에서 들어가도 게시물 안 보임)
- [x] 굿즈: 성민 시안 9종 반영 (public/goods/)
- [x] 평ㅊ양 캐릭터 = 인형 시안 사진 (`config.ts` CHARACTER_IMAGES)
- [ ] 곤드레밥 실제 사진 (지금은 말린 곤드레 나물)
- [ ] 실제 사진으로 교체 (참고용 풍경 사진 쓰는 투어: 선자령·치즈체험·배추농원·육백마지기, 썰매는 겨울 사진) → 같은 파일명으로 덮어쓰고 photoNote 지우기
- [x] 첫 화면 가볍게: 코스 상세·투어·면세점·발권 화면·카카오맵은 들어갈 때 불러옴 (App.tsx lazy)
- [ ] 발표 전 교통 시간표 재확인
- [x] Vercel 배포 → https://pyeong-chang-swiss-tour.vercel.app (main에 push하면 자동 재배포)
