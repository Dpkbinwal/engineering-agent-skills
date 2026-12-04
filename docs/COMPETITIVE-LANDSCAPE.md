# Competitive landscape and differentiation

Research snapshot: 5 December 2026. This is a directional review of public repositories and documentation, not an exhaustive market census. Feature availability changes quickly; re-check upstream projects before publishing comparative claims.

## Existing projects worth studying

| Project | What it already does well | What this collection should not claim |
|---|---|---|
| [Matt Pocock skills](https://github.com/mattpocock/skills) | Requirement grilling, domain vocabulary/ADRs, planning, TDD, triage, implementation workflows, and engineering productivity | Do not claim that grilling, documentation-backed planning, or senior-engineer workflows are new |
| [obra/superpowers](https://github.com/obra/superpowers) | Brainstorming, writing plans, TDD, systematic debugging, review, subagent workflows, and verification before completion | Do not claim that a disciplined idea-to-ship loop, TDD, or evidence-before-done is new |
| [Agent Skills specification](https://agentskills.io/specification) | Portable folder-based skills with `SKILL.md`, optional scripts, references, and assets | Do not invent incompatible frontmatter or assume every host discovers skills in the same path |
| [Addy Osmani agent-skills comparison](https://github.com/addyosmani/agent-skills/blob/main/docs/comparison.md) | Documents full-SDLC skill collections and compares lifecycle coverage | Do not claim full-SDLC coverage by itself is unique |
| [SWEStash workflow skills](https://github.com/SWEStash/swe-workflow-skills) | Broad software lifecycle skill collection and evaluation-oriented framing | Do not claim that a large catalog or skill router is unique |
| [Arete Consortium AI skills](https://github.com/Arete-Consortium/ai-skills) | Engineering personas, agents, and workflows | Do not claim senior-engineer personas or multi-agent workflows are unique |

## Proposed differentiation

This repository should earn its place through execution quality, not novelty of names.

1. **Evidence contracts:** every finding must identify evidence, confidence, and what was not inspected.
2. **Risk-based composition:** workflows choose a minimal set of skills based on change type and blast radius.
3. **Cross-boundary correctness:** emphasize API consumers, database ownership, migrations, authorization, retries, and distributed failure modes.
4. **Verification ledger:** map every completion claim to a fresh command, test, artifact, or human approval.
5. **Portable, framework-neutral guidance:** avoid assuming TypeScript, React, PostgreSQL, a particular cloud, or one coding agent.
6. **Evaluation-first authoring:** pressure-test skills with adversarial scenarios and compare agent behavior with and without the skill.

## Honest positioning

The individual practices in this collection are not all novel. The product thesis is a carefully composed, portable set of senior-engineering habits with explicit evidence requirements, risk-based routing, and reproducible evaluations. Differentiation must be demonstrated in benchmark results and user feedback, not asserted in README copy.
