# SEED 대학생 투자 연구 동아리

SEED는 농협대학교 투자 연구 동아리의 공식 웹사이트입니다. 기업·산업 리서치 보고서를 발간하고 공개합니다.

---

## 📋 목차

1. [로컬에서 확인하기](#로컬에서-확인하기)
2. [새 보고서 추가하기](#새-보고서-추가하기)
3. [폴더 구조](#폴더-구조)
4. [배포하기](#배포하기)

---

## 로컬에서 확인하기

파일 탐색기에서 직접 열면 일부 기능(보고서 목록 등)이 작동하지 않습니다. 아래 명령으로 간단한 로컬 서버를 띄운 후 확인하세요.

```powershell
# 1. 프로젝트 폴더로 이동
cd C:\Users\dhlim\OneDrive\Desktop\nhuseed

# 2. 로컬 서버 실행
python -m http.server 5500
```

그다음 브라우저에서 **http://localhost:5500** 에 접속하면 됩니다.

---

## 새 보고서 추가하기 (가장 중요)

새 리서치 보고서를 올릴 때는 다음 두 가지만 하면 됩니다.

### 단계 1: PDF 파일 올리기

리서치 보고서 PDF 파일을 `reports/` 폴더에 넣습니다.

```
reports/2026-12-10-005930.pdf
```

파일 이름은 **날짜-티커.pdf** 형태로 짓는 것이 좋습니다. (예: 2026-12-10-005930.pdf)

### 단계 2: `data/reports.json`에 항목 추가

`data/reports.json` 파일을 열어 `reports` 배열의 **맨 위**에 새 항목을 추가하세요.

```json
{
  "id": "2026-12-10-005930",
  "company": "삼성전자",
  "ticker": "005930",
  "title": "반도체 투자 적정성 분석",
  "sector": "반도체",
  "opinion": "BUY",
  "date": "2026-12-10",
  "cohort": "24기",
  "summary": "실적 개선 전망",
  "targetPrice": "120,000",
  "currentPrice": "98,000",
  "upside": "+22.45%",
  "authors": ["홍길동", "김철수"],
  "file": "reports/2026-12-10-005930.pdf"
}
```

### 각 항목 설명

| 항목 | 설명 | 예시 |
|------|------|------|
| `id` | 보고서 고유 ID (중복되지 않게) | `2026-12-10-005930` |
| `company` | 기업 이름 | `삼성전자` |
| `ticker` | 종목 코드 | `005930` |
| `title` | 보고서 제목 | `반도체 투자 적정성 분석` |
| `sector` | 섹터 (필터에 사용) | `반도체` |
| `opinion` | 투자의견 (`BUY` / `HOLD` / `SELL`) | `BUY` |
| `date` | 발간일 (`YYYY-MM-DD`) | `2026-12-10` |
| `cohort` | SEED 기수 | `24기` |
| `summary` | 한두 줄 요약 | `실적 개선 전망` |
| `targetPrice` | 목표주가 (숫자만, 콤마 포함 가능) | `120,000` |
| `currentPrice` | 기준가격 (숫자만, 콤마 포함 가능) | `98,000` |
| `upside` | 상승여력 (`+` 또는 `-` 포함) | `+22.45%` |
| `authors` | 작성자 리스트 | `["홍길동", "김철수"]` |
| `file` | PDF 파일 경로 (`reports/` 기준) | `reports/2026-12-10-005930.pdf` |

> ⚠️ **주의:** JSON은 쉼표 하나만 틀려도 전체 목록이 뜨지 않습니다. 수정 후에는 <https://jsonlint.com> 에 붙여 넣어 검사하면 안전합니다.

---

## 폴더 구조

```
nhuseed/
├─ index.html               메인 페이지
├─ reports.html             리서치 아카이브 (필터 · 검색 · PDF 뷰어)
├─ member.html              멤버 로그인 페이지
├─ calendar.html            캘린더 페이지
├─ upload.html              세션 자료 업로드 페이지
├─ dashboard.html           펀드 운용 대시보드 (멤버 전용)
├─ css/
│   └─ coinbase.css         전체 스타일 (Pretendard 글꼴)
├─ js/
│   ├─ main.js              헤더 · 히어로 슬라이더 · 애니메이션
│   └─ reports.js           보고서 로딩 · 카드 렌더링 · PDF 뷰어
├─ data/
│   ├─ reports.json         보고서 목록 ← 새 보고서 추가하는 곳
│   └─ careers.json         선배 재직 기업 목록
├─ reports/                 PDF 파일 보관 폴더
└─ assets/                  로고 SVG
```

---

## 배포하기

정적 사이트라 GitHub Pages, Netlify, Vercel 어디에나 올리면 바로 동작합니다.

**GitHub Pages 기준:**

1. GitHub에 저장소를 만들고 이 폴더 전체를 푸시
2. 저장소 Settings → Pages → Source를 `main` 브랜치로 지정
3. 몇 분 뒤 `https://<계정명>.github.io/<저장소명>` 에서 공개됩니다

---

## 아직 해야 할 것

- [ ] 실제 보고서 PDF를 `reports/` 폴더에 추가
- [ ] 실제 선배 재직 기업 명단을 `data/careers.json` 에 입력
- [ ] 소셜 채널 주소와 도메인을 `index.html` / `reports.html` 에 교체
- [ ] `assets/logo.svg` · `assets/logo-mark.svg`를 SEED 로고로 교체 (배경 투명 필수)
