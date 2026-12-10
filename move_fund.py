# index.html에서 FUND PERFORMANCE 섹션을 제거하고 member.html에 추가

# 1. index.html 읽기
with open('index.html', 'r', encoding='utf-8') as f:
    index_lines = f.readlines()

# 271-344 행(1-based, 인덱스 270-343)을 제거
fund_section_lines = index_lines[270:344]

# 271-344 제거: 인덱스 270-343을 삭제
new_index_lines = index_lines[:270] + index_lines[344:]

with open('index.html', 'w', encoding='utf-8') as f:
    f.writelines(new_index_lines)

print("index.html 수정 완료: FUND PERFORMANCE 섹션 제거됨")

# 3. member.html 읽기
with open('member.html', 'r', encoding='utf-8') as f:
    member_lines = f.readlines()

# 109번 줄(인덱스 108)은 </main>, 그 앞에 FUND 섹션 삽입
new_member_lines = member_lines[:108] + fund_section_lines + member_lines[108:]

with open('member.html', 'w', encoding='utf-8') as f:
    f.writelines(new_member_lines)

print("member.html 수정 완료: FUND PERFORMANCE 섹션 추가됨")
