with open('index.html', 'r', encoding='utf-8') as f:
    content = f.read()

# 섹션 시작점 찾기
about_start = content.index('<!-- ================= ABOUT =================')
research_start = content.index('<!-- ================= RESEARCH =================')
activity_start = content.index('<!-- ================= ACTIVITY =================')
footer_start = content.index('<!-- ================= FOOTER =================')

# 각 섹션 추출
about_section = content[about_start:research_start]
research_section = content[research_start:activity_start]
activity_section = content[activity_start:footer_start]

# 새로운 순서: ABOUT → ACTIVITY → RESEARCH
new_content = content[:about_start] + about_section + activity_section + research_section + content[footer_start:]

with open('index.html', 'w', encoding='utf-8') as f:
    f.write(new_content)

print('섹션 순서 재배치 완료: ABOUT → ACTIVITY → RESEARCH')
