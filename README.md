# SEED 웹사이트

대학생 투자 연구 동아리 SEED의 공식 웹사이트입니다. 빌드 도구 없이 동작하는 정적 사이트입니다.

## 로컬에서 보기

파일 탐색기에서 직접 열면 보고서 목록이 뜨지 않습니다. 아래처럼 간단한 로컬 서버를 띄워서 보세요.

```powershell
cd C:\Users\dhlim\OneDrive\Desktop\nhuseed
python -m http.server 5500
```

그다음 브라우저에서 <http://localhost:5500> 에 접속합니다.

---

## 새 보고서 올리기 (2단계)

### 1. PDF 파일을 넣습니다

PDF를 `reports/` 폴더에 복사합니다.

```
reports/2026-12-08-005930.pdf
```

### 2. `data/reports.json`에 항목을 추가합니다

`reports` 배열의 **맨 앞**에 아래 형식으로 붙여 넣고 값만 바꾸면 됩니다.

```json
{
  "id": "2026-12-08-005930",
  "company": "삼성전자",
  "ticker": "005930",
  "title": "보고서 제목",
  "sector": "반도체",
  "opinion": "BUY",
  "date": "2026-12-08",
  "cohort": "24기",
  "summary": "두세 줄 요약입니다.",
  "targetPrice": "120,000원",
  "currentPrice": "98,000원",
  "upside": "+22.45%",
  "authors": ["홍길동", "김철수"],
  "file": "reports/2026-12-08-005930.pdf"
}
```

| 필드 | 설명 |
|------|------|
| `id` | 내부 고유값. 겹치지 않게만 하면 됩니다 |
| `sector` | 섹터 필터에 사용 |
| `opinion` | `BUY` / `HOLD` / `SELL` — 카드 색이 자동으로 바뀝니다 |
| `upside` | `+`로 시작하면 초록, `-`로 시작하면 빨강으로 표시됩니다 |
| `date` | 반드시 `YYYY-MM-DD` 형식 |
| `file` | `reports/` 폴더 기준 경로 |

JSON은 쉼표 하나만 틀려도 목록 전체가 뜨지 않습니다. 수정 후에는 <https://jsonlint.com> 같은 곳에 붙여 넣어 검사해 보면 안전합니다.

---

## 폴더 구조

```
nhuseed/
├─ index.html          메인 페이지
├─ reports.html        리서치 아카이브 (필터 + 검색 + PDF 뷰어)
├─ member.html         멤버 로그인 페이지
├─ calendar.html       캘린더 페이지
├─ upload.html         세션 자료 업로드 페이지
├─ dashboard.html      펀드 운용 대시보드 (멤버 전용)
├─ css/coinbase.css    설계 토큰 및 전체 스타일 (Pretendard)
├─ js/main.js          헤더 · 히어로 슬라이더 · 스크롤 애니메이션
├─ js/reports.js       보고서 로딩 · 카드 렌더링 · PDF 뷰어
├─ data/reports.json   보고서 목록 ← 보고서 추가는 여기
├─ data/careers.json   선배 재직 기업 목록
├─ reports/            PDF 파일 보관 폴더
└─ assets/             로고 SVG
```

---

## 배포

정적 파일이라 GitHub Pages, Netlify, Vercel 어디에나 폴더째 올리면 바로 동작합니다.

GitHub Pages 기준:

1. GitHub에 저장소를 만들고 이 폴더 전체를 푸시
2. 저장소 Settings → Pages → Source를 `main` 브랜치 루트로 지정
3. 몇 분 뒤 `https://<계정명>.github.io/<저장소명>` 에서 공개됩니다

---

## 아직 채워야 하는 것

- **실제 보고서 PDF** — `reports/` 안의 파일은 뷰어 동작 확인용 자리표시 PDF입니다
- **실제 CAREER 명단** — `data/careers.json` 의 예시 목록을 실제 확인된 회사로 교체
- **소셜 채널·도메인** — `index.html` / `reports.html` / JSON-LD의 네이버 카페·인스타그램·유튜브 주소와 `og:url` 등은 SEED 채널로 교체하세요(`<!-- TODO -->` 표시된 자리)
- **로고** — `assets/logo.svg`·`assets/logo-mark.svg`를 SEED 로고로 교체 완료(배경 투명 필수)