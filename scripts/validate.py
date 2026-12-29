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
        rows.append((num,q,answer.strip()))
        labels[level] += 1
        anchors.setdefault(p.resolve(),set()).add('q'+num)

require(len(paths)==21,'Expected 21 chapters')
require(len(rows)==525,'Expected 525 entries')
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
print('Difficulty:',dict(labels))
