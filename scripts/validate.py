"""Check chapter counts, IDs, unique Q&A, expected links, and content completeness."""
from pathlib import Path
from collections import Counter
import re, sys

from build_readme import run as check_readme
check_readme(check=True)

root = Path(__file__).resolve().parents[1]
questions = root / "questions"
paths = sorted(questions.glob("*.md"))
errors = []
rows, labels = [], Counter()
english_rows, hinglish_rows, practical_ids = [], [], []
english_depth, hinglish_depth = [], []
anchors = {}
def require(cond, msg):
    if not cond:
        errors.append(msg)
def norm(s):
    return re.sub(r'\W+', ' ', s.casefold()).strip()

for p in paths:
    raw = p.read_text(encoding="utf-8")
    pieces = re.split(r'<a name="q(\d{3})"></a>\n\n### (\d{3})\. (.+)\n\n\*\*(Beginner|Intermediate|Advanced|Scenario)\*\*\n\n', raw)
    require((len(pieces)-1) % 5 == 0, f'Malformed chapter {p.name}')
    require((len(pieces)-1)//5 == 25, f'Expected 25 entries in {p.name}')
    require('Official reading: ' in pieces[0], f'Missing references: {p.name}')
    for i in range(1, len(pieces), 5):
        anchor, num, q, level, answer = pieces[i:i+5]
        require(anchor==num, f'Anchor mismatch {num}')
        require(q.endswith('?'), f'Question punctuation {num}')
        require(len(answer.split())>=12, f'Answer incomplete {num}')
        require(not re.search(r'\b(?:TBD|TODO|FIXME|lorem ipsum|answer coming soon)\b',answer,re.I), f'Placeholder {num}')
        require(answer.count('**English:**')==1 and answer.count('**Hinglish:**')==1, f'Missing or repeated language labels {num}')
        en_extra=re.findall(r'<!-- DEPTH:EN:START -->\s*\*\*In practice:\*\* (.*?)\s*<!-- DEPTH:EN:END -->',answer,re.S)
        hi_extra=re.findall(r'<!-- DEPTH:HI:START -->\s*\*\*Aur samjho:\*\* (.*?)\s*<!-- DEPTH:HI:END -->',answer,re.S)
        require(len(en_extra)==len(hi_extra)==1, f'Expanded bilingual detail missing {num}')
        if en_extra and hi_extra:
            require(len(en_extra[0].split())>=12 and len(hi_extra[0].split())>=8,f'Expanded context too short {num}')
            require(answer.index('**English:**') < answer.index('<!-- DEPTH:EN:START -->') < answer.index('**Hinglish:**') < answer.index('<!-- DEPTH:HI:START -->'),f'Expanded context out of order {num}')
            english_depth.append(en_extra[0]); hinglish_depth.append(hi_extra[0])

        parts=re.fullmatch(r'\*\*English:\*\* (.*?)(?:\n\n(\*\*Practical example.*?))?\n\n\*\*Hinglish:\*\* (.*?)(?:\n\n\*\*Example samjho:\*\* (.*))?',answer.strip(),re.S)
        require(parts is not None, f'Language content malformed {num}')
        if parts:
            english,practical,hinglish,example_hinglish=parts.groups()
            require(not any(x in hinglish for x in ("**Practical example","```","**Expected behavior:**","**English:**")), f"English/code must precede Hinglish {num}")
            if practical:
                require(example_hinglish is not None and bool(example_hinglish.strip()), f"Missing final Hinglish example explanation {num}")
                require("**Expected behavior:**" in practical and "**Hinglish:**" not in practical, f"Mixed example ordering {num}")
            else:
                require(example_hinglish is None and "**Practical example" not in english, f"Unmatched example {num}")
            require(len(english.split())>=12 and len(hinglish.split())>=12, f'Missing full explanation {num}')
            require(not re.search(r'[\u0900-\u097f]',hinglish), f'Hinglish must use Roman script {num}')
            require(norm(english)!=norm(hinglish), f'English duplicated in Hinglish {num}')
            english_rows.append(english.strip())
            hinglish_rows.append(hinglish.strip())
        if '**Practical example' in answer:
            require(answer.count('**Practical example')==1 and answer.count('**Expected behavior:**')==1 and answer.count('**Example samjho:**')==1, f'Incomplete practical example {num}')
            require(len(re.findall(r'^```',answer,re.M))==2, f'Unbalanced code fence {num}')
            require(answer.index('**English:**') < answer.index('**Practical example') < answer.index('**Expected behavior:**') < answer.index('**Hinglish:**') < answer.index('**Example samjho:**'), f'Expected English, code, result, then Hinglish {num}')
            require(not re.search(r'^```',answer.split('**Hinglish:**',1)[1],re.M), f'Code duplicate/after Hinglish {num}')
            practical_ids.append(num)
        rows.append((num,q,answer.strip()))
        labels[level] += 1
        anchors.setdefault(p.resolve(),set()).add('q'+num)

require(len(paths)==21,'Expected 21 chapters')
require(len(rows)==525,'Expected 525 entries')
require(len(english_rows)==len(hinglish_rows)==525,'Every question needs both language explanations')
require(len({norm(a) for a in english_depth})==len({norm(a) for a in hinglish_depth})==525,'Every question must have distinct expanded context in each language')

require(len({norm(a) for a in english_rows})==525,'Duplicate normalized English explanations')
require(len({norm(a) for a in hinglish_rows})==525,'Duplicate normalized Hinglish explanations')
require(len(practical_ids)>=242,'Expected all practical examples')
require([n for n,_,_ in rows]==[f'{n:03}' for n in range(1,526)],'IDs must be unique consecutive 001–525')
require(len({norm(q) for _,q,_ in rows})==len(rows),'Duplicate normalized questions')
require(len({norm(a) for _,_,a in rows})==len(rows),'Duplicate normalized answers')
for p in [*paths, root/'README.md', root/'INDEX.md', root/'CONTRIBUTING.md', root/'CONTENT-LICENSE.md', root/'examples/README.md']:
    raw=p.read_text()
    for url in re.findall(r'\]\(([^\s)]+)\)',raw):
        if url.startswith(('http://','https://','mailto:')): continue
        file, _, anchor=url.partition('#')
        dst=(p.parent/file).resolve() if file else p.resolve()
        require(dst == root or root in dst.parents, f'Link outside repo: {url}')
        require(dst.exists(), f'{p.name}: missing link {url}')
        if anchor.startswith('q') and dst in anchors:
            require(anchor in anchors[dst],f'{p.name}: missing question anchor {url}')
require(len(re.findall(r'^- \[Q\d{3}', (root/'INDEX.md').read_text(),re.M))==525, 'Index must list all questions')
if errors:
    print('\n'.join(errors),file=sys.stderr); sys.exit(1)
print(f'PASS: {len(rows)} distinct questions and answers, {len(paths)} chapters, {sum(len(a.split()) for _,_,a in rows):,} answer words; internal links / index valid.')
print(f'Bilingual audit: {len(english_rows)} English explanations ({sum(len(x.split()) for x in english_rows):,} words); {len(hinglish_rows)} Hinglish explanations ({sum(len(x.split()) for x in hinglish_rows):,} words); {len(practical_ids)} practical examples with expected behavior.')
print(f'Expanded context: {len(english_depth)} English and {len(hinglish_depth)} Hinglish notes, {sum(len(x.split()) for x in english_depth+hinglish_depth):,} additional words.')
print('Difficulty:',dict(labels))
