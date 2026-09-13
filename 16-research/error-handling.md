# Error Handling (Research Stack)

> **Status:** RESEARCH / PLANNED. Implementation status: **PLANNED**.  
> **Brand:** Robber Baron  
> **Companions:** [`observability.md`](16-research/observability), [`../14-backtesting/failure-modes.md`](../14-backtesting/failure-modes.md)

---

## Simple View

Research stack errors should **fail loud**, leave provenance, and never silently write “success” ResearchResults.

---

## Practical View — Classes

| Class | Examples | Response |
|-------|----------|----------|
| Data | Missing PIT, schema break | Abort run; flag registry |
| Protocol | Invalid fold recipe | Reject at submit |
| Numeric | NaN explosion | Abort; retain logs |
| Resource | OOM, timeout | Retry policy limited; meter usage |
| Validation | Gate fail | Record verdict; no tier up |
| Security | Secret detected | Quarantine; alert |

> **WARNING**
> Auto-retry that changes seeds mid-confirmatory run can invalidate determinism claims—log retries explicitly.

---

## Mathematical View

Error handling defines partial functions: on failure, emit \(\bot\) with witness rather than a fabricated \(\hat\Phi\).

---

## Related pages

- [`deterministic-research.md`](16-research/deterministic-research)  
- [`../15-model-validation/numerical-accuracy.md`](../15-model-validation/numerical-accuracy.md)  

---

*A clean crash beats a quiet lie.*
