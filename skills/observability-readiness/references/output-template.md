# Observability readiness report template

```markdown
**Change reviewed:** <endpoint/job/integration and commit or PR>

**Verdict:** <Ready | Ready with gaps (N must-fix) | Not ready>

**Signals ("healthy" means):**
| Operation | Healthy means | Evidence it is measured |
|---|---|---|
| <book a slot> | <95% < 800 ms, < 1% errors> | `metrics.py:40` histogram / MISSING |

**Gaps (most severe first):**
| # | Severity | Area | Evidence | Gap | Fix |
|---|---|---|---|---|---|
| 1 | Must-fix | Alert | no alert config found | Nobody is paged when booking errors rise | Alert: error ratio > 2% for 10 min, owner <team>, runbook link |
| 2 | Must-fix | Trace | `worker.py:58` publishes without trace id | Context lost at the queue | Copy trace id into message attributes; read it in the consumer |
| 3 | Should-fix | Redaction | `api.py:77` logs `request.headers` | Authorization header in logs | Log an allow-list of fields |

**Fields, metrics and alerts to add:**
- Log fields: <operation, outcome, duration_ms, correlation_id>
- Metrics: <name, type, labels>
- Alert: <condition, window, owner, runbook>

**Verification status:**
- Instrumentation read in code: <files>
- Telemetry seen in a running environment: UNVERIFIED | <evidence>
- Dashboards / alerts exist in the monitoring tool: UNVERIFIED | BLOCKED (no access)
```
