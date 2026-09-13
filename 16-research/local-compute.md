# Local Compute

> **Status:** RESEARCH / PLANNED. Implementation status: **PLANNED**.  
> **Brand:** Robber Baron  
> **Companions:** [`research-hardware.md`](16-research/research-hardware), [`../01-architecture/adr/ADR-006-coreml-local-deploy.md`](../01-architecture/adr/ADR-006-coreml-local-deploy.md), [`../18-compute-economics/`](../18-compute-economics/)

---

## Simple View

Robber Baron research is expected to support **local-first compute**: run experiments on a researcher’s machine (and later optional remote runners) with explicit metering when multi-tenant economics exist.

> **IMPORTANT**
> Local compute does not relax validation discipline. A laptop Sharpe is still a Sharpe under protocol.

---

## Practical View

### Motivations

- Privacy of experimental code/ideas  
- Iteration latency  
- Use of personal accelerators (e.g. Apple Silicon—candidate)  
- Cost control before cloud burst  

### Requirements (intent)

- Environment lock + provenance  
- Resource usage reporting  
- Clear boundary: local research ≠ production inference SLA  
- No hardcoded private network endpoints in docs/code samples  

---

## Mathematical View

Local and remote runners implement the same \(R(c,d,s)\); environment class becomes part of provenance witness \(w\).

---

## Related pages

- [`performance-engineering.md`](16-research/performance-engineering)  
- [`../26-policies/security-and-secrets.md`](../26-policies/security-and-secrets.md)  

---

*Run locally; archive globally.*
