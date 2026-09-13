# Financial ML Overview

> **Status:** RESEARCH / PLANNED. Implementation status: **PLANNED**.
>
> Brand: **Robber Baron**. Companions: [`labels.md`](07-financial-machine-learning/labels), [`leakage.md`](07-financial-machine-learning/leakage), [`walk-forward-validation.md`](07-financial-machine-learning/walk-forward-validation), [`../06-machine-learning/machine-learning-overview.md`](../06-machine-learning/machine-learning-overview.md), [`../00-overview/philosophy.md`](../00-overview/philosophy.md).

---

## Simple View

Financial ML is ordinary ML practiced under hostile conditions: tiny SNR, dependence, non-stationarity, adaptive adversaries (other traders), and a community expert at fooling itself with backtests.

Robber Baron’s stance: **forecasts first**, economic translation second, never skip validation hygiene.

---

## Practical View — Distinctive concerns

| Concern | Why it bites |
|---------|----------------|
| Label design | Defines what “skill” even means |
| Leakage | Creates immortal paper Sharpes |
| Overlapping outcomes | Breaks i.i.d. CV |
| Costs & fills | Statistical skill ≠ economic value |
| Multiplicity | Libraries of trials |
| Drift | Yesterday’s fit dies |
| Meta-labels | Filter forecasts; don’t invent them from nowhere |

### Research roles (PLANNED software)

- Label & feature builders with PIT clocks  
- Purged CV / embargo schedulers  
- Drift monitors  
- Multiplicity ledgers (all trials logged)  

---

## Mathematical View — Risk under dependence

Standard ERM assumes i.i.d. samples. Financial samples \(z_t=(x_t,y_t)\) are dependent; risk estimates need blocking, purging, or model-based dependence. Overlapping labels induce strong serial correlation in losses—naive SE lie.

---

## Failure modes of “finance-flavored sklearn”

1. `train_test_split(shuffle=True)`  
2. Accuracy on imbalanced barriers  
3. Feature shopping on the test decade  
4. Ignoring corporate actions / listing bias  
5. RL agents “profitable” in perfect-fill simulators  

---

## Robber Baron use case (PLANNED)

**Intent:** Enforce FML protocols as code gates on research results—unsigned results without purge policy / baselines / multiplicity log cannot enter the archive as accepted.

**Implementation status:** **PLANNED**.

---

## Related pages

- [`overfitting.md`](07-financial-machine-learning/overfitting)  
- [`../01-architecture/adr/ADR-008-ml-as-forecast-not-trade-oracle.md`](../01-architecture/adr/ADR-008-ml-as-forecast-not-trade-oracle.md)  

---

*Hostile data. Humble protocols. Planned enforcement.*

<!-- SUBSTANTIVE_EXPANSION -->

---

## Extended Simple Level

financial ml overview is easy to underestimate because it sounds like process rather than math. In Robber Baron it is load-bearing: without this discipline, every fancy model becomes a story generator.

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

When a research result involving **financial ml overview** is submitted:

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

This page (`docs/07-financial-machine-learning/financial-ml-overview.md`) should be treated as binding RESEARCH intent for future Robber Baron software gates.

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
