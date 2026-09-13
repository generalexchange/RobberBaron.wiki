# Experiment Tracking

> **Status:** RESEARCH / PLANNED. Implementation status: **PLANNED**.  
> **Brand:** Robber Baron  
> **Companions:** [`experiment-registry.md`](16-research/experiment-registry), [`computational-provenance.md`](16-research/computational-provenance)

---

## Simple View

**Experiment tracking** records each run’s parameters, metrics, artifacts, and lineage so multiplicity is visible and reproduction is possible.

---

## Practical View

### What to log (intent)

- Config / hyperparams  
- Data refs  
- Metrics over time  
- Artifacts (plots, summaries)  
- Seeds, durations, exit status  
- Parent experiment id  
- Human notes (non-authoritative)

> **IMPORTANT**
> Unlogged trials still count ethically—but cannot support high tiers.

### Anti-patterns

- Overwriting prior runs in place  
- Metrics without metric definitions  
- Tracking only winners  

---

## Mathematical View

Tracker stores sequence \((e_i, \theta_i, \hat\Phi_i)\). Selection bias corrections need \(M = |\{e_i\}|\).

---

## Related pages

- [`experiment-comparison.md`](16-research/experiment-comparison)  
- [`observability.md`](16-research/observability)  

---

*If the trial isn’t logged, the discovery isn’t earned.*
