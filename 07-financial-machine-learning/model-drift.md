# Model Drift

> **Status:** RESEARCH / PLANNED. Implementation status: **PLANNED**.
>
> Brand: **Robber Baron**. Companions: [`feature-drift.md`](07-financial-machine-learning/feature-drift), [`walk-forward-validation.md`](07-financial-machine-learning/walk-forward-validation), [`calibration.md`](07-financial-machine-learning/calibration), [`../05-time-series/stationarity.md`](../05-time-series/stationarity.md), [`regime-detection.md`](07-financial-machine-learning/regime-detection).

---

## Simple View

**Model drift** means predictive performance degrades as the world moves away from the training measure. In markets this is the default, not the exception.

---

## Practical View

### Monitors (PLANNED)

- Rolling proper scores vs baseline  
- Calibration slope/intercept over time  
- Residual ACF structure breaks  
- Champion–challenger refit cadence  

### Responses

- Scheduled walk-forward refits  
- Regime-conditional models  
- Kill switches when score vs naive collapses  
- Investigate feature drift first ([`feature-drift.md`](07-financial-machine-learning/feature-drift))  

> **IMPORTANT**
> Refitting constantly without nested protocol is another path to overfitting the recent past.

---

## Mathematical View

Risk \(R_t(f)=\mathbb{E}_{P_t}[\ell(f(X),Y)]\) under moving \(P_t\). A fixed \(f_{\hat\theta}\) optimized for \(P_{\mathrm{train}}\) need not control \(R_t\). Detect via sequential tests / CUSUM-style monitors on loss differentials (RESEARCH design).

---

## Failure modes / Robber Baron

**Failure modes:** ignoring slow decay; attributing drift to “bad luck” forever; refit thrash.  
**Robber Baron use case (PLANNED):** drift dashboards on live-like paper forecast streams; archive degradation events.  
**Implementation status:** **PLANNED**.

---

## Related pages

- [`overfitting.md`](07-financial-machine-learning/overfitting)  
- [`../06-machine-learning/time-series-foundation-models.md`](../06-machine-learning/time-series-foundation-models.md)  

---

*Models age in calendar time—watch the score, not the myth.*

<!-- SUBSTANTIVE_EXPANSION -->

---

## Extended Simple Level

model drift is easy to underestimate because it sounds like process rather than math. In Robber Baron it is load-bearing: without this discipline, every fancy model becomes a story generator.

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

When a research result involving **model drift** is submitted:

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

This page (`docs/07-financial-machine-learning/model-drift.md`) should be treated as binding RESEARCH intent for future Robber Baron software gates.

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
