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

## 새 보고서 추가하기 (2단계)

새 리서치 보고서를 올릴 때는 다음 두 가지만 하면 됩니다.

### 1단계: PDF 파일 올리기

PDF 파일을 `reports/` 폴더에 넣습니다.

```
reports/2026-12-10-005930.pdf
```

파일 이름은 `날짜-티커.pdf` 형태로 짓는 것이 좋습니다.

### 2단계: `data/reports.json`에 항목 추가

`data/reports.json` 파일을 열어 `reports` 배열의 **맨 위**에 새 항목을 붙여 넣고 값만 바꾸세요.

```json
{
  "id": "2026-12-10-005930",
  "company": "삼성전자",
  "ticker": "005930",
  "title": "보고서 제목",
  "sector": "반도체",
  "opinion": "BUY",
  "date": "2026-12-10",
  "cohort": "24기",
  "summary": "두세 줄 요약입니다.",
  "targetPrice": "120,000",
  "currentPrice": "98,000",
  "upside": "+22.45%",
  "authors": ["홍길동", "김철수"],
  "file": "reports/2026-12-10-005930.pdf"
}
```

### 항목 설명

| 항목 | 설명 | 예시 |
|------|------|------|
| `id` | 보고서 고유 ID. 중복되지 않게 아무 값이나 | `2026-12-10-005930` |
| `company` | 기업 이름 | `삼성전자` |
| `ticker` | 종목 코드 | `005930` |
| `title` | 보고서 제목 | `반도체 투자 적정성 분석` |
| `sector` | 섹터 (필터에 사용) | `반도체` |
| `opinion` | 투자의견 (`BUY` / `HOLD` / `SELL`) | `BUY` |
| `date` | 발간일 (`YYYY-MM-DD`) | `2026-12-10` |
| `cohort` | SEED 기수 | `24기` |
| `summary` | 한두 줄 요약 | `실적 개선 전망` |
| `targetPrice` | 목표주가 (콤마 포함) | `120,000` |
| `currentPrice` | 현재주가 (콤마 포함) | `98,000` |
| `upside` | 상승여력 (`+` 또는 `-` 포함) | `+22.45%` |
| `authors` | 작성자 리스트 | `["홍길동", "김철수"]` |
| `file` | PDF 파일 경로 | `reports/2026-12-10-005930.pdf` |

> ⚠️ **JSON 주의사항**: 쉼표 하나만 틀려도 전체 목록이 뜨지 않습니다. 수정한 후 <https://jsonlint.com> 에 붙여 넣어 검사하면 안전합니다.

---

## 폴더 구조

```
nhuseed/
├─ index.html            메인 페이지
├─ reports.html          리서치 아카이브 (필터 + 검색 + PDF 뷰어)
├─ member.html           멤버 로그인 페이지
├─ calendar.html         캘린더 페이지
├─ upload.html           세션 자료 업로드 페이지
├─ dashboard.html        펀드 운용 대시보드 (멤버 전용)
├─ css/coinbase.css      설계 토큰 및 전체 스타일
├─ js/main.js            헤더 · 히어로 슬라이더 · 스크롤 애니메이션
├─ js/reports.js         보고서 로딩 · 카드 렌더링 · PDF 뷰어
├─ data/reports.json     보고서 목록 ← 보고서 추가하는 곳
├─ data/careers.json     선배 재직 기업 목록
├─ reports/              PDF 파일 보관 폴더
└─ assets/               로고 SVG
```

---

## 배포

정적 파일이라 GitHub Pages, Netlify, Vercel 어디에나 폴더째 올리면 바로 동작합니다.

**GitHub Pages 기준:**

1. GitHub에 저장소를 만들고 이 폴더 전체를 푸시
2. 저장소 Settings → Pages → Source를 `main` 브랜치 루트로 지정
3. 몇 분 뒤 `https://<계정명>.github.io/<저장소명>` 에서 공개됩니다

---

## 아직 채워야 하는 것

- **실제 보고서 PDF** — `reports/` 안에 실제 보고서 PDF를 추가
- **실제 CAREER 명단** — `data/careers.json` 의 예시 목록을 실제 회사로 교체
- **소셜 채널·도메인** — 네이버 카페·인스타그램·유튜브 주소 등을 SEED 채널로 교체
- **로고** — `assets/logo.svg`·`assets/logo-mark.svg`를 SEED 로고로 교체 (배경 투명 필수)
