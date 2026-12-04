# Security boundary review template

```markdown
**Scope:** <change/endpoints reviewed>

**Verdict:** <No findings in checked areas | Findings: N high, N medium, N low | Block>

**Boundary map**
| Entry point | Evidence | Caller | Touches | Auth? | Object-level check? |
|---|---|---|---|---|---|
| `GET /workspaces/{id}/files` | `api/files.go:40` | any logged-in user | files table, blob store | yes | **No**: only checks login |

**Findings** (ranked)
| # | Severity | Location | Abuse case | Impact | Fix |
|---|---|---|---|---|---|
| 1 | High | `api/files.go:48` | As user in workspace A, request `/workspaces/<B>/files` | Reads another tenant's files | Authorize membership of `{id}` from session; return 404 on mismatch |

**Checks run**
| Area | Result | Status |
|---|---|---|
| Authentication on all entry points | <...> | Checked / UNVERIFIED |
| Object-level authorization | | |
| Tenant filter in queries, jobs, caches, storage paths | | |
| Mass assignment / forbidden fields | | |
| Input to sink (SQL, path, URL, HTML, shell) | | |
| Secrets in code, logs, responses | | |
| Least privilege of keys/roles | | |

**Denial-path tests**
- Exists: <file:line or none>
- To add: anonymous -> 401; wrong user -> 403/404; wrong tenant -> 404; wrong role -> 403; each with no side effect.

**Not checked / limits:** <deployed config, network, IdP, dependency CVEs; NOT RUN / BLOCKED items>
```
