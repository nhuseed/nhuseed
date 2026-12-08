# SEED 웹사이트

대학생 투자 연구 동아리 SEED의 공식 웹사이트입니다. 빌드 도구 없이 동작하는 정적 사이트입니다.
디자인은 **Coinbase 마케팅 서페이스(인스티튜셔널 크립토 브랜드)**를 기반으로 하며, **폰트는 Pretendard**로 전면 교체하고 **브랜드 명을 UFIC → SEED**로 통일한 설계 토큰 및 컴포넌트 규격을 따릅니다(상세: `SEED 디자인 시스템.md`).

## 로컬에서 보기

**주의:** `index.html`을 파일 탐색기에서 더블클릭해 열면 보고서 목록이 뜨지 않습니다.
브라우저 보안 정책상 `file://` 에서는 `data/reports.json`을 읽을 수 없기 때문입니다.
아래처럼 간단한 로컬 서버를 띄워서 보세요.

```powershell
cd C:\Users\DHL\Desktop\nhuseed
python -m http.server 5500
```

그다음 브라우저에서 <http://localhost:5500> 에 접속합니다.

## 새 보고서 올리기 (2단계)

### 1. PDF 파일을 넣습니다

PDF를 `reports/` 폴더에 복사합니다. 파일명은 `연도-월-종목영문명.pdf` 형식을 권장합니다.

```
reports/2026-06-hd-hyundai-heavy.pdf
```

### 2. `data/reports.json`에 한 항목을 추가합니다

`reports` 배열의 **맨 앞**에 아래 형식으로 붙여 넣고 값만 바꾸면 됩니다.
(날짜순으로 자동 정렬되므로 위치가 정확하지 않아도 괜찮습니다.)

```json
{
  "id": "2026-09-samsung-electronics",
  "company": "삼성전자",
  "ticker": "005930",
  "title": "보고서 제목",
  "summary": "카드와 검색에 쓰이는 두세 줄 요약입니다.",
  "sector": "반도체",
  "opinion": "BUY",
  "targetPrice": "120,000원",
  "currentPrice": "98,000원",
  "upside": "+22.45%",
  "date": "2026-09-01",
  "cohort": "24기",
  "authors": ["홍길동", "김철수"],
  "file": "reports/2026-09-samsung-electronics.pdf"
}
```

| 필드 | 설명 |
|------|------|
| `id` | 사이트 내부에서 쓰는 고유값. 겹치지 않게만 하면 됩니다 |
| `sector` | 리서치 페이지의 필터 버튼이 이 값에서 **자동으로 생성**됩니다 |
| `opinion` | `BUY` / `HOLD` / `SELL` — 카드 색이 자동으로 바뀝니다 |
| `upside` | `+`로 시작하면 초록, `-`로 시작하면 빨강으로 표시됩니다 |
| `date` | 반드시 `YYYY-MM-DD` 형식 |
| `file` | 프로젝트 폴더 기준 경로 |

JSON은 쉼표 하나만 틀려도 목록 전체가 뜨지 않습니다. 수정 후에는
<https://jsonlint.com> 같은 곳에 붙여 넣어 검사해 보면 안전합니다.

## MEMBER 섹션 (로그인 전용) 채우기

메인 페이지 하단의 멤버 전용 영역은 `id="member"` 섹션이며, 로그인 폼 UI가 기본으로 들어 있습니다.
실제 인증은 백엔드와 연동해야 하므로, 현재는 정적 로그인 화면으로 표시됩니다.

## 폴더 구조

```
nhuseed/
├─ index.html          메인 페이지
├─ reports.html        리서치 아카이브 (필터 + 검색 + PDF 뷰어)
├─ css/coinbase.css      Coinbase 마케팅 서페이스 기반 SEED 설계 토큰 및 전체 스타일 (Pretendard)
├─ js/main.js            헤더 · 히어로 슬라이더 · 스크롤 애니메이션
├─ js/reports.js         보고서 로딩 · 카드 렌더링 · PDF 뷰어
├─ js/careers.js         MEMBER 섹션 연동 스크립트 (기존 CAREER 스크립트 재사용)
├─ data/reports.json   보고서 목록  ← 보고서 추가는 여기
├─ data/careers.json   선배 재직 기업 목록  ← 명단 확인 후 수정 필요
├─ reports/            PDF 파일 보관 폴더
└─ assets/             로고 SVG
```

## 디자인 시스템

사이트의 틀(HTML 구조, JS 동작, 클래스 이름)은 기존 사이트를 거의 그대로 유지하고,
시각 언어만 **Coinbase 마케팅 서페이스**로 교체했습니다(서체 Pretendard, 단일 액션 블루 #0052ff,
전체 폭 다크 히어로 + 부유형 프로덕트 UI 모크업, 프레스 scale(0.95)).

| 항목 | SEED 디자인 시스템 적용 값 |
|------|----------------------------|
| 영감 / 베이스 | Coinbase 마케팅 서페이스 (인스티튜셔널 크립토 브랜드) |
| 서체 | Pretendard Variable (표시체 400 / 본문 400/600/700), 숫자는 등폭 글꼴 |
| 브랜드 컬러(단일 액션) | Coinbase Blue `#0052ff` |
| 프레스 상태 | `#003ecc` |
| 비활성 CTA | `#a8b8cc` |
| 캔버스 배경 | `#ffffff` |
| 서피스 소프트 | `#f7f7f7` (교대 밴드) |
| 서피스 스트롱 | `#eef0f3` (세컨더리 버튼, 검색 필) |
| 서피스 다크 | `#0a0b0d` (전체 폭 다크 히어로) |
| 서피스 다크 엘리베이티드 | `#16181c` (부유 카드) |
| 본문 글자 | `#5b616e` (16px / 400 / 1.5) |
| 잉크 (헤딩) | `#0a0b0d` |
| 헤어라인 보더 | `#dee1e6` (1px) |
| 카드 반경 | xl 24px (피처 카드), pill 100px (CTA), full 9999px (아이콘) |
| 컨트롤 높이 | CTA 44px, 히어로 CTA 56px, 입력 48px |
| 여백 사다리 | 4·8·12·16·20·24·32·48px, 섹션 96px |
| 글자 굵기 | 400 / 600 / 700 (표시체는 400 고정) |
| 상호작용 | 프레스 `transform: scale(0.95)`, 호버 미정의 |
| 포커스 | 2px Coinbase Blue 아웃라인 |
| 그림자 | `0 4px 12px rgba(0,0,0,0.04)` 단일 티어 (호버 카드 전용) |
| 모션 | 120ms 프레스, `prefers-reduced-motion` 존중 |

## 배포

정적 파일이라 GitHub Pages, Netlify, Vercel 어디에나 폴더째 올리면 바로 동작합니다.
GitHub Pages 기준:

1. GitHub에 저장소를 만들고 이 폴더 전체를 푸시
2. 저장소 Settings → Pages → Source를 `main` 브랜치 루트로 지정
3. 몇 분 뒤 `https://<계정명>.github.io/<저장소명>` 에서 공개됩니다

## 아직 채워야 하는 것

- **실제 보고서 PDF** — `reports/` 안의 파일은 뷰어 동작 확인용 자리표시 PDF입니다
- **MEMBER 로그인 UI** — `index.html`의 `id="member"` 섹션에 정적 로그인 폼이 구현되어 있습니다.
  실제 인증은 백엔드와 연동해야 합니다.
- **소셜 채널·도메인** — `index.html` / `reports.html` / JSON-LD의 네이버 카페·인스타그램·유튜브 주소와 `og:url` 등은 SEED 채널로 교체하세요(`<!-- TODO -->` 표시된 자리)
- **로고** — `assets/logo.svg`·`assets/logo-mark.svg`를 SEED 로고로 교체 완료(배경 투명 필수)
