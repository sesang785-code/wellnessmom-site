# 웰니스맘 웹사이트 (wellnessmom.co.kr)

2026-12-16 현재 운영 중인 `https://wellnessmom.co.kr` 홈페이지의 HTML·CSS·이미지를 그대로 복제하고,
`WELLNESS MOM JOURNAL` 섹션에 티스토리 블로그(`wellnessmom.tistory.com`) 글 카드를 연결한 정적 사이트입니다.
GitHub Pages 미리보기용이며, 가비아 DNS 는 아직 이 저장소를 가리키지 않습니다.

- 미리보기: https://sesang785-code.github.io/wellnessmom-site/
- 저장소: https://github.com/sesang785-code/wellnessmom-site
- GitHub Pages 는 `gh-pages` 브랜치(루트)를 배포 원본으로 사용합니다. `main` 과 같이 바꿀 때 두 브랜치 모두 push 하세요.
  (예: `git checkout gh-pages && git merge main && git push origin gh-pages && git checkout main`)
- 정렬 미리보기: 주소 끝에 `?order=latest`(최신순) 또는 `?order=written`(작성순 1→20)을 붙입니다.

## 파일 구성

| 파일 | 설명 |
| --- | --- |
| `index.html` | 홈페이지 본문 + `WELLNESS MOM JOURNAL` 카드 섹션 |
| `style.css`, `refinement.css` | 기존 홈페이지 스타일 (원본 그대로) |
| `journal.css` | 저널 카드·카테고리 필터 스타일 (크림·버건디·화이트) |
| `journal.js` | 카드 정렬 방식과 카테고리 필터 |
| `assets/journal/journal-{번호}.jpg` | 티스토리 글 번호별 카드 썸네일 (1200×800, 3:2) |
| `wellnessmom-original.jpg`, `logo.jpg`, `wellnessmom-global-community.png` | 기존 홈페이지 이미지 (원본 그대로) |
| `robots.txt`, `sitemap.xml` | 검색 로봇·사이트맵 |

## JOURNAL 카드 순서 바꾸기

기본 순서는 **방문자 흐름(브랜드 스토리) 순서**이며, HTML의 `data-order` 값(1~19)을 따릅니다.

```
6 (유니콘 자선 모임) → 10 (웰니스맘 브랜드 소개·Recovery First) → 9 (인스타 AI 비서 뮤즈)
→ 13 (AI 비서 피클 사용법·초대 링크) → 15 (AI 비서팀 만들기) → 17 (피클 AI 4주 후기·서울역 주차비) → 18 (라이프웨이브 온라인 건물주 1편) → 19 (아프로디테 궁케어 후기) → 20 (구리펩타이드·알라비다 아이크림 리라이트) → 16 (하이지아 비타민C 샤워필터 3년 후기) → 1 (라이프웨이브 사업) → 8 (데이비드 슈미트) → 11 (라이프웨이브 사업, 웰니스 비즈니스로 선택한 6가지 이유)
→ 12 (라이프웨이브 사업과 AI로 인생 업그레이드) → 14 (라이프웨이브 X39 패치로 시작하는 1인 창업) → 7 (라이프웨이브 패치) → 4 (줄기세포 주사와 빛) → 3 (알라비다 4종) → 5 (위고비·마운자로)
```

- 2026-12-16: 연말 자선 모임(6) 카드를 맨 위로 올리고, 봉평 맛집 미가연(2) 카드는 목록에서 제외했습니다.
  (티스토리 원문 `https://wellnessmom.tistory.com/2` 은 그대로 남아 있고, 카드 썸네일 `assets/journal/journal-2.jpg` 도 보관 중입니다.)
- 2026-12-16: 웰니스맘 브랜드 소개글(10)을 두 번째 카드로 추가하고, 카드 썸네일이 커졌거나 다른 비율로 보여도 인물 얼굴 위쪽이 잘리지 않도록 `object-position:center top`(호버 확대는 `transform-origin:center top`)을 적용했습니다.
- 2026-12-16: '라이프웨이브 사업, 웰니스 비즈니스로 선택한 6가지 이유'(11)를 6번째 카드로 추가(전체 9→10, 라이프웨이브 6→7), 나머지 카드 `data-order`를 7~10으로 재정렬했습니다.
- 2026-12-17: '라이프웨이브 사업과 AI로 인생 업그레이드, 50대에도 꿈꾸며 세계를 여행하는 삶'(12)를 7번째 카드로 추가(전체 10→11, 라이프웨이브 7→8), 나머지 카드 `data-order`를 8~11로 재정렬했습니다.
- 2026-12-18: 'AI 비서 피클(Pickle) 사용법, 초대 링크부터 세팅 방법까지'(13)를 4번째 카드로 추가(전체 11→12, AI·연결 2→3), 나머지 카드 `data-order`를 5~12로 재정렬했습니다.
- 2026-12-19: '라이프웨이브 X39 패치로 시작하는 1인 창업, 직업 바꿀 필요 없는 웰니스 비즈니스'(14)를 9번째 카드로 추가(전체 12→13, 라이프웨이브 8→9), 나머지 카드 `data-order`를 10~13으로 재정렬했습니다.
- 2026-12-21: 'AI 비서 앱 추천, 50대 엄마도 가능한 AI 비서팀 만들기 (챗GPT·클로드·뮤즈·피클)'(15)를 5번째 카드로 추가(전체 13→14, AI·연결 3→4), 나머지 카드 `data-order`를 6~14로 재정렬했습니다.
- 2026-12-22: '샤워기필터 추천, 하이지아 비타민 샤워필터 3년 후기'(16)를 6번째 카드로 추가(전체 14→15, 라이프웨이브 9→10), 나머지 카드 `data-order`를 7~15로 재정렬했습니다.
- 2026-12-25: '피클 AI 후기｜AI 비서 피클 4주, 서울역 주차비 19,500원 아낀 이야기'(17)를 6번째 카드로 추가(전체 15→16, AI·연결 4→5), 나머지 카드 `data-order`를 7~16으로 재정렬했습니다.
- 2026-12-26: '라이프웨이브, 보유세·상가 공실 시대에 온라인 건물주를 꿈꾸는 이유'(18)를 7번째 카드로 추가(전체 16→17, 라이프웨이브 10→11), 나머지 카드 `data-order`를 8~17로 재정렬했습니다.
- 2026-12-27: '40대 갱년기 증상·Y존케어｜2년째 쓴 에니그마 아프로디테 궁케어 솔직 후기'(19)를 8번째 카드로 추가(전체 17→18, 라이프웨이브 11→12), 나머지 카드 `data-order`를 9~18로 재정렬했습니다.
- 2027-01-01: '구리펩타이드(GHK-Cu) 아이크림 추천｜50세 알라비다·드 라 메르 가격 비교와 아침저녁 홈케어 루틴'(20)을 9번째 카드로 추가(전체 18→19, 라이프웨이브 12→13), 나머지 카드 `data-order`를 10~19로 재정렬했습니다.

- 순서 바꾸기: `journal.js` 맨 위 `var JOURNAL_ORDER = 'journey';` 한 줄만 바꾸면 됩니다.
  - `'journey'` 방문자 흐름 순서 (기본, `data-order` 1→19)
  - `'latest'` 최신순 (`data-no` 20 → 1)
  - `'written'` 작성순 (`data-no` 1 → 20)
- 파일을 고치지 않고 미리보기만 바꿔 보려면 주소 끝에 `?order=latest` 또는 `?order=written` 을 붙입니다.
  (예: `https://sesang785-code.github.io/wellnessmom-site/?order=written`)

## 카드 추가·수정

`index.html` 의 `#journalGrid` 안에 카드(`<a class="journal-card">`)를 하나 더 붙이고 썸네일을 `assets/journal/` 에 넣습니다.

- `data-no`: 티스토리 글 번호 (`https://wellnessmom.tistory.com/{번호}`)
- `data-order`: 방문자 흐름 순서
- `data-cat`: `connect` (AI·연결) / `lifewave` (라이프웨이브) / `charity` (자선·모임)
- `data-published`: 발행일 (`YYYY-MM-DD`)
- 상단 강조 배지: 썸네일 안의 `<span class="journal-first">처음 오셨다면</span>`
- 카테고리 배지: `<span class="journal-badge" data-cat="...">표시 이름</span>`
- 필터 버튼의 개수(`<span>9</span>`)는 `journal.js` 가 자동으로 다시 계산합니다.
