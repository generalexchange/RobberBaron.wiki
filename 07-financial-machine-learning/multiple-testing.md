# Multiple Testing

> **Status:** RESEARCH / PLANNED. Implementation status: **PLANNED**.
>
> Brand: **Robber Baron**. Companions: [`overfitting.md`](07-financial-machine-learning/overfitting), [`../04-statistics/hypothesis-testing.md`](../04-statistics/hypothesis-testing.md), [`../05-time-series/momentum.md`](../05-time-series/momentum.md), [`walk-forward-validation.md`](07-financial-machine-learning/walk-forward-validation).

---

## Simple View

Test one hypothesis at 5% and you accept a known false-alarm rate. Test a thousand silently and you *will* find stars. Finance is a factory of silent tests: every parameter grid cell, every asset, every blog idea.

---

## Practical View

### What counts as a test

- Each model family / hyperparameter point evaluated on the same path  
- Each label definition tried  
- Each subgroup / regime slice examined for “where it works”  
- Each chart inspected until a pattern appears (researcher DF)  

### Mitigations

| Approach | Idea |
|----------|------|
| Bonferroni / Holm | Conservative family-wise control |
| FDR (Benjamini–Hochberg) | Allow controlled false discoveries |
| Holdout / pre-registration | Only one primary claim |
| Deflated / adjusted Sharpe frameworks | Haircut for search (literature) |
| Ledger | Force visibility of \(M\) |

> **IMPORTANT**
> Corrections assume you know \(M\). Hidden searches make every \(p\)-value fan fiction.

---

## Mathematical View

For independent tests, \(P(\exists\ \text{false reject})\le 1-(1-\alpha)^M\). Dependence complicates exact control—still, \(M\) large is damning. Selection-adjusted inference is an active RESEARCH area; Robber Baron prefers operational controls (ledgers, sealed holdouts) over pretending exact theory solves culture.

---

## Failure modes / Robber Baron

**Failure modes:** correcting only the final 5 models after informal search of 500; slicing until significant.  
**Robber Baron use case (PLANNED):** mandatory trial counters in research configs; primary endpoint declaration.  
**Implementation status:** **PLANNED**.

---

## Related pages

- [`overfitting.md`](07-financial-machine-learning/overfitting)  
- [`../04-statistics/resampling.md`](../04-statistics/resampling.md)  

---

*Count the tries. Or the stars mean nothing.*

<!-- SUBSTANTIVE_EXPANSION -->

---

## Extended Simple Level

multiple testing is easy to underestimate because it sounds like process rather than math. In Robber Baron it is load-bearing: without this discipline, every fancy model becomes a story generator.

Think in obligations:

1. What would falsify today’s claim?
2. What information was legally knowable?
3. What baseline already exists?
4. What did we try and discard (multiplicity)?
5. What happens in the ugly regime?

If you cannot answer those, you are not ready to present a research result—regardless of charts.

---

## Extended Practical Level

### Operator runbook (PLANNED)

When a research result involving **multiple testing** is submitted:

1. Schema validation of configs
2. Automatic checks for shuffle-CV forbidden patterns
3. Presence of baseline deltas
4. Presence of purge/embargo parameters when labels overlap
5. Archive write with immutable ids
6. Optional LLM narrative assist bound to archive fields only

### Human review prompts

- Where could leakage still hide?
- Is economic friction modeled or hand-waved?
- Are eras cherry-picked?
- Does the claim language match predictive vs causal reality?

This page (`docs/07-financial-machine-learning/multiple-testing.md`) should be treated as binding RESEARCH intent for future Robber Baron software gates.

### Concrete scenarios

**Scenario A — Calm markets:** Metrics look stable; researchers grow confident; drift monitors seem boring. Keep collecting—boredom is when process decays.

**Scenario B — Break week:** Scores collapse versus naive; the correct response is diagnosis (feature drift, label shift, feed fault), not silent hyperparameter thrash on the same wounded window.

**Scenario C — Narrative pressure:** Stakeholders want a sharper story. Language assists may draft, but numbers must remain injected from quant artifacts. Refuse fabricated precision.

---

## Extended Mathematical / Conceptual Level

Formally, research integrity is a property of a protocol Π producing artifacts A=Π(data, seed, config). Reproducibility requires (data version, config, seed) ↦ A to be recoverable. Validity requires Π to forbid illegal filtrations and undeclared search.

Let M be the set of models inspected. Any reported maximizer m★ = arg max_{m∈M} Ŝ(m) must be interpreted relative to |M|. Ignoring |M| converts noise into narrative.

For retrieval/context systems, replace "model" with "chunk/context pack" and require PIT filters: retrieve(d | asof ≤ t). For similarity search, require embargo gaps so adjacency is not mistaken for analogy.

---

## Cross-links for operators

- Philosophy: `../00-overview/philosophy.md` (resolve relative to this file’s depth)
- Methodology: `../00-overview/research-methodology.md`
- Walk-forward ADR: `../01-architecture/adr/ADR-010-walk-forward-validation.md`
- ML-as-forecast ADR: `../01-architecture/adr/ADR-008-ml-as-forecast-not-trade-oracle.md`
- Floppydisk PIT: `../02-floppydisk/point-in-time-data.md`

---

## Worked micro-example (illustrative, not empirical claims)

Suppose two candidate systems issue daily probabilistic direction forecasts. System A is logistic with ridge; System B is a richer nonlinear model. Over 10 walk-forward blocks, record log loss and Brier for each, plus a naive base-rate forecaster. Only if B beats A *and* naive on the pre-registered primary score—with multiplicity accounting for other candidates tried—does B advance. A prettier equity curve constructed after the fact does not count.

No numeric leaderboard is asserted here; the example defines **shape of proof**, not a fabricated result.

---

## Robber Baron status block

| Field | Value |
|-------|-------|
| Brand | Robber Baron |
| Knowledge status | RESEARCH |
| Software status | PLANNED |
| Fake metrics / fake APIs | Forbidden in this doc set |
| Numeric authority | Quant pipelines + cited primaries—not LLMs |

---

*Write protocols you would trust when money and reputation are both on the line.*
