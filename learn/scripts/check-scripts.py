"""Find words that mix Latin and Cyrillic letters (typos like "hablaмос" or "наast") in course files.
Run: python -I scripts/check-scripts.py"""
import glob
import re
import sys

sys.stdout.reconfigure(encoding="utf-8")

WORD = re.compile(r"(?:[Ѐ-ӿ]+[A-Za-z]+|[A-Za-z]+[Ѐ-ӿ]+)[A-Za-zЀ-ӿ]*")
found = 0
for path in sorted(glob.glob("src/content/courses/*.ts")):
    for no, line in enumerate(open(path, encoding="utf-8"), 1):
        clean = line.replace("\\n", "  ")
        for m in WORD.finditer(clean):
            found += 1
            print(f"{path}:{no}: {m.group(0)}")
print(f"{found} mixed word(s)")
sys.exit(1 if found else 0)
