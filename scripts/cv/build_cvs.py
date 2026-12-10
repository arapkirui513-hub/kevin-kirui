"""Build the .docx and .txt CVs from the Markdown sources in public/cv/.

The Markdown files are the source of truth. This script turns each one into:
  - a .docx that reuses template.docx (styles, bullets, fonts, page setup), and
  - a .txt plain-text version.
PDFs are exported from the .docx files by export_pdfs.ps1 (Microsoft Word).

Usage (from the repo root):
    python scripts/cv/build_cvs.py

Markdown shapes it understands, in the order a CV uses them:
    # Name
    **Headline**
    contact line
    ## Section
    ### Entry title            followed by either
    Organisation | dates       (experience and education: dates go right)
    Tech, stack, list          (projects: no " | ", the whole line goes right)
    - bullet
    **Label:** text            (skills)
    plain paragraph
Only the shapes above are supported; anything else raises an error.
"""

from __future__ import annotations

import re
import sys
import zipfile
from datetime import datetime, timezone
from pathlib import Path
from xml.sax.saxutils import escape

ROOT = Path(__file__).resolve().parents[2]
CV_DIR = ROOT / "public" / "cv"
TEMPLATE = Path(__file__).with_name("template.docx")

# (markdown file stem, docx title)
CVS = [
    ("Kevin-Kirui-HealthTech-CV", "Kevin Kirui, Healthcare AI Product Systems Specialist CV"),
    ("Kevin-Kirui-Biomedical-Engineering-CV", "Kevin Kirui, Biomedical Engineering Technologist CV"),
]

FONT = '<w:rFonts w:ascii="Arial" w:cs="Arial" w:eastAsia="Arial" w:hAnsi="Arial"/>'


def run(text: str, *, bold=False, color: str | None = None, size: int = 21) -> str:
    props = FONT
    if bold:
        props += "<w:b/><w:bCs/>"
    if color:
        props += f'<w:color w:val="{color}"/>'
    props += f'<w:sz w:val="{size}"/><w:szCs w:val="{size}"/>'
    text = escape(text, {"'": "&apos;", '"': "&quot;"})
    return f'<w:r><w:rPr>{props}</w:rPr><w:t xml:space="preserve">{text}</w:t></w:r>'


def para(ppr: str, *runs: str) -> str:
    return f"<w:p><w:pPr>{ppr}</w:pPr>{''.join(runs)}</w:p>"


# Paragraph properties copied from the original CV documents.
P_NAME = '<w:spacing w:after="40"/>'
P_CONTACT = '<w:pBdr><w:bottom w:val="single" w:color="123A5C" w:sz="12" w:space="6"/></w:pBdr><w:spacing w:after="80"/>'
P_SECTION = '<w:keepNext/><w:pBdr><w:bottom w:val="single" w:color="B8C7D6" w:sz="6" w:space="2"/></w:pBdr><w:spacing w:after="80" w:before="220"/>'
P_ENTRY = '<w:keepNext/><w:tabs><w:tab w:val="right" w:pos="9746"/></w:tabs><w:spacing w:after="0" w:before="120"/>'
P_ORG = '<w:keepNext/><w:spacing w:after="40" w:line="264"/>'
P_BULLET = '<w:pStyle w:val="ListParagraph"/><w:numPr><w:ilvl w:val="0"/><w:numId w:val="2"/></w:numPr><w:spacing w:after="40" w:line="264"/>'
P_BODY = '<w:spacing w:after="60" w:line="264"/>'


def parse(md: str) -> list[tuple[str, ...]]:
    """Turn the Markdown into a flat list of typed blocks."""
    lines = [l.rstrip() for l in md.replace("\r\n", "\n").split("\n")]
    blocks: list[tuple[str, ...]] = []
    i = 0
    while i < len(lines):
        line = lines[i]
        if not line:
            i += 1
        elif line.startswith("# "):
            blocks.append(("name", line[2:]))
            i += 1
        elif re.fullmatch(r"\*\*[^*]+\*\*", line) and blocks and blocks[-1][0] == "name":
            blocks.append(("headline", line[2:-2]))
            i += 1
        elif blocks and blocks[-1][0] == "headline":
            blocks.append(("contact", line))
            i += 1
        elif line.startswith("## "):
            blocks.append(("section", line[3:]))
            i += 1
        elif line.startswith("### "):
            meta = lines[i + 1] if i + 1 < len(lines) else ""
            if not meta or meta.startswith(("#", "- ")):
                raise ValueError(f"Entry '{line}' needs a line under it")
            blocks.append(("entry", line[4:], meta))
            i += 2
        elif line.startswith("- "):
            blocks.append(("bullet", line[2:]))
            i += 1
        else:
            m = re.fullmatch(r"\*\*([^*]+:)\*\* (.+)", line)
            if m:
                blocks.append(("labelled", m.group(1), m.group(2)))
            elif "*" in line or line.startswith(("#", ">")):
                raise ValueError(f"Unsupported Markdown: {line!r}")
            else:
                blocks.append(("body", line))
            i += 1
    return blocks


# A contact line longer than this wraps, and Word would break it at the first
# hyphen that fits (inside "arapkirui513-hub", for example). Lines this long
# are broken at the last " | " separator within CONTACT_LINE_CHARS instead.
CONTACT_WRAP_OVER = 110
CONTACT_LINE_CHARS = 100


def contact_runs(line: str) -> list[str]:
    if len(line) <= CONTACT_WRAP_OVER:
        return [run(line, size=20)]
    cut = line.rfind(" | ", 0, CONTACT_LINE_CHARS)
    if cut == -1:
        return [run(line, size=20)]
    return [run(line[:cut] + " |", size=20), "<w:r><w:br/></w:r>", run(line[cut + 3 :], size=20)]


def to_document_xml(blocks, template_xml: str) -> str:
    out = []
    for kind, *parts in blocks:
        if kind == "name":
            out.append(para(P_NAME, run(parts[0], bold=True, color="123A5C", size=40)))
        elif kind == "headline":
            out.append(para(P_NAME, run(parts[0], bold=True, color="0F7B6C", size=24)))
        elif kind == "contact":
            out.append(para(P_CONTACT, *contact_runs(parts[0])))
        elif kind == "section":
            out.append(para(P_SECTION, run(parts[0].upper(), bold=True, color="123A5C", size=22)))
        elif kind == "entry":
            title, meta = parts
            if " | " in meta:
                org, dates = meta.rsplit(" | ", 1)
            else:
                org, dates = None, meta
            out.append(para(P_ENTRY, run(title, bold=True), run("\t" + dates, color="444444", size=20)))
            if org:
                out.append(para(P_ORG, run(org, color="123A5C")))
        elif kind == "bullet":
            out.append(para(P_BULLET, run(parts[0])))
        elif kind == "labelled":
            out.append(para(P_BODY, run(parts[0] + " ", bold=True), run(parts[1])))
        elif kind == "body":
            out.append(para(P_BODY, run(parts[0])))
    head = template_xml[: template_xml.index("<w:body>") + len("<w:body>")]
    sect = re.search(r"<w:sectPr>.*?</w:sectPr>", template_xml, flags=re.S).group(0)
    return head + "".join(out) + sect + "</w:body></w:document>"


def to_txt(blocks) -> str:
    out: list[str] = []
    for kind, *parts in blocks:
        if kind == "name":
            out.append(parts[0].upper())
        elif kind in ("headline", "contact"):
            out.append(parts[0])
        elif kind == "section":
            out += ["", parts[0].upper(), ""]
        elif kind == "entry":
            if out and out[-1] != "":
                out.append("")
            out += [parts[0], parts[1]]
        elif kind == "bullet":
            out.append("- " + parts[0])
        elif kind == "labelled":
            out.append(f"{parts[0]} {parts[1]}")
        elif kind == "body":
            out.append(parts[0])
    return "\r\n".join(out) + "\r\n"


def write_docx(path: Path, document_xml: str, title: str) -> None:
    now = datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
    with zipfile.ZipFile(TEMPLATE) as src, zipfile.ZipFile(path, "w", zipfile.ZIP_DEFLATED) as dst:
        for item in src.infolist():
            data = src.read(item.filename)
            if item.filename == "word/document.xml":
                data = document_xml.encode("utf-8")
            elif item.filename == "docProps/core.xml":
                core = data.decode("utf-8")
                core = re.sub(r"<dc:title>.*?</dc:title>", f"<dc:title>{escape(title)}</dc:title>", core)
                core = re.sub(
                    r'(<dcterms:(created|modified) xsi:type="dcterms:W3CDTF">).*?(</dcterms:\2>)',
                    lambda m: m.group(1) + now + m.group(3),
                    core,
                )
                data = core.encode("utf-8")
            dst.writestr(item, data)


def main() -> int:
    with zipfile.ZipFile(TEMPLATE) as z:
        template_xml = z.read("word/document.xml").decode("utf-8")
    out_dir = Path(sys.argv[1]) if len(sys.argv) > 1 else CV_DIR
    out_dir.mkdir(parents=True, exist_ok=True)
    for stem, title in CVS:
        blocks = parse((CV_DIR / f"{stem}.md").read_text(encoding="utf-8"))
        (out_dir / f"{stem}.txt").write_bytes(to_txt(blocks).encode("utf-8"))
        write_docx(out_dir / f"{stem}.docx", to_document_xml(blocks, template_xml), title)
        print(f"built {stem}.docx and {stem}.txt in {out_dir}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
