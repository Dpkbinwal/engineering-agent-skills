# Domain model template

```markdown
# Domain model: <area> (draft, based on commit <sha or date>)

## Glossary
| Term | Meaning (one sentence) | Seen in |
|---|---|---|
| <term> | <definition> | `<file:line>`, UI `<string key>`, doc `<path>` |

## Conflicts surfaced (not resolved)
| Concept | Layer A | Layer B | Likely source of truth | Why |
|---|---|---|---|---|
| <concept> | schema: `<value>` `<file:line>` | UI: "<label>" `<file:line>` | <layer> | <evidence> |

## Entities and value objects
- **<Entity>** (identity: <key>; owned by aggregate <X>; actors: <roles>)
- **<ValueObject>** (immutable; defined by <fields>; equality by value)
- Relationships: <A> 1..* <B>, <B> *..1 <C>

## Invariants
| # | Rule (testable sentence) | Enforced at | Status |
|---|---|---|---|
| I1 | <always-true statement> | `<file:line>` / DB constraint / nowhere | CONFIRMED / UNVERIFIED |

## State machine: <Entity>
| From | Event | Guard | To | Who | Side effects |
|---|---|---|---|---|---|
| <state> | <event> | <condition> | <state> | <role> | <jobs, events, emails> |

Terminal states: <list>. Transitions the code allows but are suspicious: <list with file:line>.

## Source of truth
| Fact | Owner | Copies / derived in |
|---|---|---|
| <fact> | `<table/service>` | <cache, export, job> |

## Open questions for the business
1. <question>: options <a / b>, affects <invariant or transition>
```
