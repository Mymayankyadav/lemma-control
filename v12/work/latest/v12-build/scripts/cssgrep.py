# Find CSS rules whose selector matches a regex; print selector + declarations (trimmed)
import sys, re
pat = re.compile(sys.argv[1])
files = sys.argv[2:]
for f in files:
    s = open(f, encoding='utf-8', errors='replace').read()
    # strip comments
    s = re.sub(r'/\*.*?\*/', '', s, flags=re.S)
    # naive tokenizer handling @media blocks one level
    i = 0; depth = 0; stack = []
    for m in re.finditer(r'([^{}]*)\{([^{}]*)\}', s):
        sel = m.group(1).strip()
        if pat.search(sel):
            print(f'{f.split("/")[-1]}: {sel[:300]}\n    {{ {m.group(2).strip()[:600]} }}')
