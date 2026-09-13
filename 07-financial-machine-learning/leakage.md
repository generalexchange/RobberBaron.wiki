# Leakage

> **Status:** RESEARCH / PLANNED leakage tests. Implementation status: **PLANNED**.
>
> Brand: **Robber Baron**. Companions: [`features.md`](07-financial-machine-learning/features), [`labels.md`](07-financial-machine-learning/labels), [`purged-cv.md`](07-financial-machine-learning/purged-cv), [`../02-floppydisk/point-in-time-data.md`](../02-floppydisk/point-in-time-data.md), [`../04-statistics/conditional-probability.md`](../04-statistics/conditional-probability.md).

---

## Simple View

**Leakage** is any path by which information from outside the legal information set \(\mathcal{I}_t\) contaminates training or evaluation at \(t\). It is the most common manufacturer of miraculous backtests.

> **WARNING**
> If performance looks too good, debug leakage before celebrating alpha.

---

## Practical View — Taxonomy

| Type | Example |
|------|---------|
| Target leakage | Feature correlates with label via shared future |
| Train/test bleed | Random shuffle; scaling fit on full sample |
| Overlap bleed | CV folds sharing label horizons |
| Survivorship | Training only on survivors |
| Revision | Using final macro vintage as of print |
| Latency fiction | Features at \(t\) not available until \(t+\delta\) |
| Soft leakage | Human picks model after peeking at test |

### Defenses (PLANNED)

- PIT data layer  
- Purge + embargo  
- Scaling inside folds only  
- Latency budgets in feature configs  
- Blind test eras  
- Automated “impossible skill” alarms (RESEARCH thresholds—not fake metrics here)  

---

## Mathematical View

Legal predictor: \(f_t\) must be \(\mathcal{F}_t\)-measurable for filtration of available info. Leakage means using measurable maps w.r.t. a larger filtration \(\mathcal{F}_{t+\delta}\).

---

## Failure modes of anti-leakage theater

- Purging incorrectly while embeddings still peek  
- Embargo too short vs label horizon  
- “We used walk-forward” but tuned on the same forward path repeatedly  

## Robber Baron use case (PLANNED)

**Intent:** Leakage review checklist + unit tests required for accepted research results.

**Implementation status:** **PLANNED**.

---

## Related pages

- [`embargo.md`](07-financial-machine-learning/embargo)  
- [`overfitting.md`](07-financial-machine-learning/overfitting)  
- [`../05-time-series/kalman-filter.md`](../05-time-series/kalman-filter.md) (smoother leakage)  

---

*If the future helped you fit, the past will not help you trade.*

<!-- SUBSTANTIVE_EXPANSION -->

---

## Extended Simple Level

leakage is easy to underestimate because it sounds like process rather than math. In Robber Baron it is load-bearing: without this discipline, every fancy model becomes a story generator.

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

When a research result involving **leakage** is submitted:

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

This page (`docs/07-financial-machine-learning/leakage.md`) should be treated as binding RESEARCH intent for future Robber Baron software gates.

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
