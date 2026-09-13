# Deterministic Research

> **Status:** RESEARCH / PLANNED. Implementation status: **PLANNED**.  
> **Brand:** Robber Baron  
> **Companions:** [`reproducibility.md`](16-research/reproducibility), [`../11-monte-carlo/pseudo-random-numbers.md`](../11-monte-carlo/pseudo-random-numbers.md), [`../15-model-validation/numerical-accuracy.md`](../15-model-validation/numerical-accuracy.md)

---

## Simple View

**Deterministic research** means controlling sources of randomness and underspecified parallelism so reruns match within policy. Where nondeterminism remains (GPU reductions, etc.), document it and widen tolerances.

---

## Practical View

### Control knobs

- PRNG seeds for model init, bootstrap, MC  
- Data loader shuffle seeds  
- Thread/BLAS thread counts  
- Hash-stable unordered structures  
- Explicit float dtype policies  

### When bit-identity is impossible

Declare `repro_mode: tolerance` with ε policy—do not pretend.

> **IMPORTANT**
> Determinism enables trust in diffs; it does not create alpha.

---

## Mathematical View

A computation is deterministic if it is a pure function of \((c,d,s,\mathrm{env})\). Stochastic algorithms become deterministic conditional on \(s\).

---

## Related pages

- [`performance-engineering.md`](16-research/performance-engineering)  
- [`error-handling.md`](16-research/error-handling)  

---

*Seed the truth you can; label the rest.*
