#!/usr/bin/env python3
"""Agent Skills repository validator (stdlib only).

Usage:
  python scripts/validate-skills.py           # errors fail, eval coverage gaps are warnings
  python scripts/validate-skills.py --strict  # eval coverage gaps also fail
"""
from pathlib import Path
import re
import sys

ROOT = Path(__file__).resolve().parents[1]
SKILLS = ROOT / "skills"
EVALS = ROOT / "evals"
CASES = EVALS / "cases"
STRICT = "--strict" in sys.argv[1:]

MIN_DESC, MAX_DESC = 60, 1024
MAX_LINES = 500
MIN_SCENARIOS = 3

errors: list[str] = []
warnings: list[str] = []
LINK_RE = re.compile(r"\[[^\]]*\]\(([^)\s]+)\)")


def check_links(md_file: Path, label: str) -> None:
    """Every relative markdown link must resolve to an existing file or folder."""
    for target in LINK_RE.findall(md_file.read_text(encoding="utf-8")):
        if re.match(r"^[a-z]+:", target) or target.startswith("#"):
            continue  # external URL, mailto:, or in-page anchor
        path = (md_file.parent / target.split("#", 1)[0]).resolve()
        if not path.exists():
            errors.append(f"{label}: broken link '{target}'")


skill_dirs = sorted(p for p in SKILLS.iterdir() if p.is_dir())
skill_names = {p.name for p in skill_dirs}

for skill_dir in skill_dirs:
    name = skill_dir.name
    skill_file = skill_dir / "SKILL.md"
    if not skill_file.exists():
        errors.append(f"{name}: missing SKILL.md")
        continue
    text = skill_file.read_text(encoding="utf-8")
    if not text.startswith("---\n"):
        errors.append(f"{name}: missing YAML frontmatter opener")
        continue
    parts = text.split("---", 2)
    if len(parts) < 3:
        errors.append(f"{name}: missing YAML frontmatter closer")
        continue
    front, body = parts[1], parts[2]

    # Frontmatter: name
    name_match = re.search(r"(?m)^name:\s*([a-z0-9-]+)\s*$", front)
    if not name_match:
        errors.append(f"{name}: missing/invalid name")
    elif name_match.group(1) != name:
        errors.append(f"{name}: frontmatter name does not match directory")
    if len(name) > 64 or not re.fullmatch(r"[a-z0-9]+(?:-[a-z0-9]+)*", name):
        errors.append(f"{name}: invalid skill directory name")

    # Frontmatter: description
    desc_match = re.search(r'(?m)^description:\s*["\']?(.+?)["\']?\s*$', front)
    if not desc_match or not desc_match.group(1).strip():
        errors.append(f"{name}: missing description")
    else:
        n = len(desc_match.group(1).strip())
        if not MIN_DESC <= n <= MAX_DESC:
            errors.append(f"{name}: description is {n} chars (expected {MIN_DESC}-{MAX_DESC})")

    # Size
    if len(text.splitlines()) > MAX_LINES:
        errors.append(f"{name}: SKILL.md exceeds recommended {MAX_LINES} lines")

    # Related skills must exist
    related = re.search(r"(?ms)^## Related skills\s*\n(.*?)(?=^## |\Z)", body)
    if related:
        for ref in re.findall(r"`([a-z0-9-]+)`", related.group(1)):
            if ref not in skill_names:
                errors.append(f"{name}: related skill '{ref}' does not exist")

    # Links in SKILL.md and references/
    check_links(skill_file, name)
    refs = skill_dir / "references"
    if refs.is_dir():
        for md in sorted(refs.rglob("*.md")):
            check_links(md, f"{name}/{md.relative_to(skill_dir).as_posix()}")

    # Eval coverage (warning until --strict).
    # Behaviour cases: evals/cases/<skill>--<slug>/prompt.md
    # Should-not-trigger coverage: a evals/cases/trigger--*/graders/not-<skill>.md file
    n_scen = sum(1 for d in CASES.glob(f"{name}--*") if (d / "prompt.md").exists()) if CASES.is_dir() else 0
    if n_scen < MIN_SCENARIOS:
        warnings.append(f"{name}: {n_scen} eval cases (need {MIN_SCENARIOS})")
    if not (CASES.is_dir() and any(CASES.glob(f"trigger--*/graders/not-{name}.md"))):
        warnings.append(f"{name}: no should-not-trigger case")

# Repository docs links
for doc in [ROOT / "README.md", ROOT / "CONTRIBUTING.md", *sorted((ROOT / "docs").glob("*.md"))]:
    if doc.exists():
        check_links(doc, doc.relative_to(ROOT).as_posix())

if STRICT:
    errors.extend(warnings)
    warnings = []

print(f"Checked {len(skill_dirs)} skills.")
if warnings:
    print(f"{len(warnings)} warning(s) (fail with --strict):")
    print("\n".join(f"WARN:  {w}" for w in warnings))
if errors:
    print("\n".join(f"ERROR: {e}" for e in errors))
    sys.exit(1)
print("Validation passed. For full format validation, run: skills-ref validate skills/<skill-name>")
