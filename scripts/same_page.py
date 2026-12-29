"""Render and verify complete same-page interview navigation (Markdown/GitHub)."""
import re
from pathlib import Path

MAX_BYTES = 500 * 1024
INDEX_START = "<!-- SAME-PAGE:INDEX:START -->"
INDEX_END = "<!-- SAME-PAGE:INDEX:END -->"
ANSWERS_START = "<!-- SAME-PAGE:ANSWERS:START -->"
ANSWERS_END = "<!-- SAME-PAGE:ANSWERS:END -->"

def link_label(text):
    return re.sub(r"([\[\]])", r"\\\1", str(text)).replace("\n", " ")

def blocks(groups):
    """groups: iterable of (title, iterable of (id, question, answer markdown))."""
    groups = [(title, list(rows)) for title, rows in groups]
    rows = [row for _, items in groups for row in items]
    ids = [r[0].lower() for r in rows]
    assert len(ids) == len(set(ids)) and all(re.fullmatch(r"[a-z]\d{3,}", v) for v in ids)
    index = [INDEX_START, "## Question index", "",
             f"**{len(rows):,} questions** · Select any question below to jump directly to its visible answer **on this README page**.", "",
             "[Jump to the answers section](#answers-on-this-page)", ""]
    answers = [ANSWERS_START, "## Answers on this page", "",
               "Answers are expanded for direct navigation. The topic files are also available for focused study.", "",
               "[↑ Back to question index](#question-index)", ""]
    for i, (title, items) in enumerate(groups, 1):
        index += [f"### {i:02}. {title}", ""]
        answers += [f"## Answers · {i:02}. {title}", ""]
        for ident, question, body in items:
            index.append(f"- [{ident.upper()}. {link_label(question)}](#{ident.lower()})")
            answers += [f"### {ident.upper()}", "", f"**{question}**", "", body.strip(), "",
                        "[↑ Back to question index](#question-index)", ""]
        index.append("")
    return "\n".join(index+[INDEX_END]), "\n".join(answers+[ANSWERS_END])

def replace_block(readme, start, end, content):
    marker = re.escape(start) + r".*?" + re.escape(end)
    assert readme.count(start) == readme.count(end) == 1, f"Missing/duplicate marker: {start}"
    return re.sub(marker, lambda _: content, readme, flags=re.S)

def verify(readme, groups):
    ids = [r[0].lower() for _, rows in groups for r in rows]
    assert len(readme.encode("utf-8")) < MAX_BYTES, "README exceeds GitHub display limit"
    index = readme.split(INDEX_START,1)[1].split(INDEX_END,1)[0]
    answers = readme.split(ANSWERS_START,1)[1].split(ANSWERS_END,1)[0]
    links = re.findall(r"\]\(#([a-z]\d{3,})\)", index)
    anchors = re.findall(r"^### ([A-Z]\d{3,})$", answers, re.M)
    assert links == ids, "Missing or reordered index question links"
    assert [a.lower() for a in anchors] == ids, "Missing or duplicate answer heading"
    assert "<details>" not in answers and "<summary>" not in answers, "Answers must remain visible"
    assert answers.count("[↑ Back to question index](#question-index)") == len(ids)+1
    for ident, label, body in (r for _, rows in groups for r in rows):
        expected = f"### {ident.upper()}\n\n**{label}**\n\n{body.strip()}"
        assert expected in answers, f"Incomplete answer: {ident}"
    # Chapter links use stable rendered anchors or existing named anchors.
    root = Path(__file__).resolve().parents[1]
    for path, fragment in re.findall(r"\]\(((?:questions|topics)/[^)#\s]+\.md)#([a-z]\d{3,})\)", answers):
        target = root / path
        assert target.is_file(), f"Missing chapter file: {path}"
        chapter = target.read_text(encoding="utf-8")
        assert (f'id="{fragment}"' in chapter or f'name="{fragment}"' in chapter
                or re.search(rf"^#{{1,6}} {fragment.upper()}$", chapter, re.M)), f"Missing chapter answer: {path}#{fragment}"
    return len(ids)

def update_marked(readme, groups):
    index, answers = blocks(groups)
    result = replace_block(readme, INDEX_START, INDEX_END, index)
    result = replace_block(result, ANSWERS_START, ANSWERS_END, answers)
    verify(result, groups)
    return result
