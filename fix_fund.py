# index.html에서 FUND 스크립트 제거, member.html에 추가

# 1. index.html 읽기
with open('index.html', 'r', encoding='utf-8') as f:
    index_lines = f.readlines()

# 269-284 행(인덱스 268-283) 제거 - FUND 관련 스크립트 블록
# 269: 빈 줄, 270: }, 271-283: 펀드 스크립트, 284: </script>
new_index_lines = index_lines[:268] + index_lines[284:]

with open('index.html', 'w', encoding='utf-8') as f:
    f.writelines(new_index_lines)

print("index.html 수정 완료: FUND 스크립트 제거됨")

# 2. member.html 읽기
with open('member.html', 'r', encoding='utf-8') as f:
    member_lines = f.readlines()

# member.html에 FUND 섹션과 스크립트 추가 (footer 전에)
# 109번 줄(인덱스 108)은 </main> 직전
# </footer> 이전(인덱스 144: <footer class="site-footer">) 직전에 삽입

fund_section = '''  <section class="section" id="fund">
    <div class="container">
      <div class="reveal" style="max-width:640px; margin-bottom:32px;">
        <p class="eyebrow">FUND MANAGEMENT</p>
        <h2 class="section-title">SEED 펀드 운용 성과</h2>
        <p class="section-lead">
          SEED 부원들이 직접 운용하는 펀드의 현재 성과를 확인하세요.
          대시보드에서 매매 기록을 관리할 수 있습니다.
        </p>
      </div>

      <div class="report-grid" style="grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap:20px; margin-bottom:32px;">
        <div class="report-card reveal">
          <div class="report-card__body">
            <div class="report-card__meta"><span class="tag">총 평가금액</span></div>
            <h3 class="report-card__title">포트폴리오 가치</h3>
            <p class="figure__value" id="fundTotal" style="font-size:30px; font-weight:700; color:var(--color-fg); margin-top:8px;">₩0</p>
            <p class="figure__value figure__value--up" id="fundTotalChange" style="font-size:15px; margin-top:4px;">+0.00%</p>
          </div>
        </div>
        <div class="report-card reveal">
          <div class="report-card__body">
            <div class="report-card__meta"><span class="tag">누적 수익</span></div>
            <h3 class="report-card__title">수익 금액</h3>
            <p class="figure__value" id="fundProfit" style="font-size:30px; font-weight:700; color:var(--color-fg); margin-top:8px;">₩0</p>
            <p class="figure__value" id="fundProfitPct" style="font-size:15px; margin-top:4px;">0.00%</p>
          </div>
        </div>
        <div class="report-card reveal">
          <div class="report-card__body">
            <div class="report-card__meta"><span class="tag">보유 종목</span></div>
            <h3 class="report-card__title">포트폴리오</h3>
            <p class="figure__value" id="fundCount" style="font-size:30px; font-weight:700; color:var(--color-fg); margin-top:8px;">0종목</p>
            <p class="figure__value" id="fundTop" style="font-size:15px; margin-top:4px;">-</p>
          </div>
        </div>
      </div>

      <div style="text-align:center;">
        <a class="btn btn--hero" href="dashboard.html">대시보드에서 상세 보기 →</a>
        <span style="font-size:12.5px; color:#7c828a; margin-left:12px;">(멤버 전용)</span>
      </div>
    </div>
  </section>

'''

# </footer> 태그 직전에 삽입
footer_idx = None
for i, line in enumerate(member_lines):
    if '<footer class="site-footer">' in line:
        footer_idx = i
        break

if footer_idx is not None:
    new_member_lines = member_lines[:footer_idx] + [fund_section] + member_lines[footer_idx:]
else:
    # </main> 직전에 삽입
    main_idx = None
    for i, line in enumerate(member_lines):
        if '</main>' in line:
            main_idx = i
            break
    if main_idx is not None:
        new_member_lines = member_lines[:main_idx] + [fund_section] + member_lines[main_idx:]
    else:
        # 파일 끝에 추가
        new_member_lines = member_lines + [fund_section]

with open('member.html', 'w', encoding='utf-8') as f:
    f.writelines(new_member_lines)

print("member.html 수정 완료: FUND PERFORMANCE 섹션 추가됨")
