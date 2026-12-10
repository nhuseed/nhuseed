# index.html과 member.html에서 FUND PERFORMANCE 섹션을 완전히 제거

# 1. index.html 읽기
with open('index.html', 'r', encoding='utf-8') as f:
    index_lines = f.readlines()

# FUND PERFORMANCE 섹션 찾기 (<!-- ================= FUND PERFORMANCE ================= -->부터 </section> 끝까지)
start_idx = None
end_idx = None
for i, line in enumerate(index_lines):
    if 'FUND PERFORMANCE' in line:
        start_idx = i
    if start_idx is not None and '</section>' in line:
        end_idx = i
        break

if start_idx is not None and end_idx is not None:
    print(f"index.html: FUND PERFORMANCE 섹션 발견 (줄 {start_idx+1}~{end_idx+1})")
    new_index_lines = index_lines[:start_idx] + index_lines[end_idx+1:]
    with open('index.html', 'w', encoding='utf-8') as f:
        f.writelines(new_index_lines)
    print("index.html 수정 완료")
else:
    print("index.html: FUND PERFORMANCE 섹션을 찾을 수 없음")

# 2. member.html 읽기
with open('member.html', 'r', encoding='utf-8') as f:
    member_lines = f.readlines()

start_idx = None
end_idx = None
for i, line in enumerate(member_lines):
    if 'FUND PERFORMANCE' in line:
        start_idx = i
    if start_idx is not None and '</section>' in line:
        end_idx = i
        break

if start_idx is not None and end_idx is not None:
    print(f"member.html: FUND PERFORMANCE 섹션 발견 (줄 {start_idx+1}~{end_idx+1})")
    new_member_lines = member_lines[:start_idx] + member_lines[end_idx+1:]
    with open('member.html', 'w', encoding='utf-8') as f:
        f.writelines(new_member_lines)
    print("member.html 수정 완료")
else:
    print("member.html: FUND PERFORMANCE 섹션을 찾을 수 없음")

print("완료!")
