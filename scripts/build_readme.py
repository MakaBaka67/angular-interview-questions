"""Regenerate the complete question list and visible answers from chapter pages."""
from pathlib import Path
import re, argparse
from same_page import update_marked, verify
ROOT=Path(__file__).resolve().parents[1]

def readme_groups():
    groups=[]
    for p in sorted((ROOT/'questions').glob('*.md')):
        raw=p.read_text(encoding='utf-8')
        title=re.match(r'^# (?:\d+\. )?(.+)$', raw, re.M).group(1)
        chunks=re.split(r'<a name="q(\d{3})"></a>\n\n### (\d{3})\. (.+)\n\n\*\*(Beginner|Intermediate|Advanced|Scenario)\*\*\n\n', raw)
        assert (len(chunks)-1)%5==0
        items=[]
        for i in range(1,len(chunks),5):
            anchor, number, question, level, answer=chunks[i:i+5]
            assert anchor==number
            # Keep GitHub's full same-page answer index within its 500 KiB limit.
            # The canonical chapter contains individualized deeper context in both languages.
            # The complete original English/code/Hinglish answer remains visible here.
            body=re.sub(r'\n\n<!-- DEPTH:(EN|HI):START -->.*?<!-- DEPTH:\1:END -->','',answer.strip(),flags=re.S).replace('](../', '](')
            items.append((f'Q{number}',question, f"**Level:** {level} · [Expanded answer in chapter](questions/{p.name}#q{number})\n\n{body}"))
        groups.append((title,items))
    return groups

def run(check=False):
    groups=readme_groups()
    dest=ROOT/'README.md'
    raw=dest.read_text(encoding='utf-8')
    new=update_marked(raw,groups)
    if check: assert raw==new, 'README navigation drift; run npm run questions'
    else: dest.write_text(new,encoding='utf-8')
    print('Same-page question navigation:',verify(new,groups))

if __name__=='__main__':
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--check',action='store_true')
    run(parser.parse_args().check)
