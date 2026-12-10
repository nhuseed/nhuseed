# index.html에서 펀드 관련 스크립트 제거
# dashboard.html을 빈 파일로 만듦

# 1. index.html 읽기
with open('index.html', 'r', encoding='utf-8') as f:
    index_lines = f.readlines()

# 270-284 행(인덱스 269-283)이 펀드 관련 스크립트 잔재
# 301번 줄(인덱스 300)에서 대시보드 링크 제거
new_index_lines = []
skip_lines = set(range(269, 284))  # 270-284 행 (0-based: 269-283)

for i, line in enumerate(index_lines):
    if i in skip_lines:
        continue
    # 대시보드 링크 제거
    if '대시보드에서 상세 보기' in line and 'href="dashboard.html"' in line:
        continue
    new_index_lines.append(line)

with open('index.html', 'w', encoding='utf-8') as f:
    f.writelines(new_index_lines)

print("index.html 수정 완료")

# 2. dashboard.html을 빈 HTML 파일로 만듦
with open('dashboard.html', 'w', encoding='utf-8') as f:
    f.write('<!doctype html>\n<html lang="ko">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n<title>SEED - 데이터 준비 중</title>\n<link rel="stylesheet" href="css/coinbase.css">\n</head>\n<body>\n<a class="skip-link" href="#main">본문으로 건너뛰기</a>\n\n<header class="site-header site-header--solid" id="header">\n  <div class="site-header__inner">\n    <a class="logo" href="index.html" aria-label="SEED 홈">\n      <img class="logo__img" src="assets/logo.svg" alt="SEED" width="200" height="64">\n    </a>\n    <nav class="nav" id="nav" aria-label="주 메뉴">\n      <a class="nav__link" href="member.html">MEMBER</a>\n    </nav>\n    <div class="nav__actions">\n      <button class="nav-menu-btn" id="menuBtn">\u2630 메뉴<span class="menu-arrow"></span></button>\n      <div class="nav-menu-dropdown" id="menuDropdown">\n        <a class="nav-menu-item" href="index.html">홈</a>\n        <a class="nav-menu-item" href="member.html">멤버</a>\n        <a class="nav-menu-item" href="#" onclick="logout()">로그아웃</a>\n      </div>\n    </div>\n    <button class="nav-toggle" id="navToggle" aria-expanded="false" aria-controls="nav">\n      <span class="sr-only">메뉴 열기</span>\n      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">\n        <path d="M3 6h18M3 12h18M3 18h18"/>\n      </svg>\n    </button>\n  </div>\n</header>\n\n<main id="main" style="padding-top: 56px;">\n  <div class="main-wrap">\n    <div style="text-align:center; padding: 80px 20px;">\n      <h1>준비 중입니다</h1>\n      <p>대시보드는 현재 준비 중입니다.</p>\n    </div>\n  </div>\n</main>\n\n<footer class="site-footer">\n  <div class="container">\n    <div class="footer__top">\n      <div>\n        <img src="assets/logo.svg" alt="SEED" width="140">\n        <p style="margin-top:18px; max-width:32ch;">Plant Today,<br>Grow Tomorrow</p>\n      </div>\n    </div>\n    <p class="footer__disclaimer">\n      \u00a9 <span id="year">2026</span> SEED 투자동아리 \u00b7 농협대학교\n    </p>\n  </div>\n</footer>\n</body>\n</html>\n')

print("dashboard.html 수정 완료")
