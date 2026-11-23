#!/usr/bin/env python3
"""One Korean name per game: rewrite the names helpers wrote differently, on Korean lines only (lines with Hangul)."""
import re, subprocess, sys
MAP = {"단어 벌집": "워드 하이브", "옥상 질주": "루프탑 스크램블", "두 개의 진실과 하나의 거짓말": "진실 둘 거짓 하나",
       "물 정렬 퍼즐": "워터 소트", "스타 배틀": "스타배틀", "스페이스 록": "운석 게임", "메모리 매치": "같은 그림 찾기",
       "디노 런": "공룡게임", "점과 상자": "점 잇기 땅따먹기", "토펜": "토펀", "사목 게임": "사목", "단어 스크램블": "단어 퍼즐",
       "같이 그리기": "함께 그리기", "두더지 잡기": "두더지 게임", "백개먼": "백가몬", "종이 점치기": "동서남북 종이접기 점",
       "이거 아니면 저거": "밸런스 게임", "4목": "사목", "가르쳐 줘": "알려 줘"}
files = subprocess.check_output(["git", "diff", "--name-only", sys.argv[1] if len(sys.argv) > 1 else "8c2cfcf"], text=True).split()
files += subprocess.check_output(["git", "ls-files", "--others", "--exclude-standard"], text=True).split()
hang = re.compile("[가-힣]")
n = 0
for f in sorted(set(files)):
    if not re.search(r"\.(ts|tsx|json)$", f) or f.startswith("scripts/korean/") or "/words/" in f:
        continue
    try:
        lines = open(f, encoding="utf-8").read().split("\n")
    except FileNotFoundError:
        continue
    out = []
    for ln in lines:
        if hang.search(ln):
            for a, b in MAP.items():
                if a in ln:
                    ln = ln.replace(a, b); n += 1
        out.append(ln)
    open(f, "w", encoding="utf-8").write("\n".join(out))
print("replaced", n)
