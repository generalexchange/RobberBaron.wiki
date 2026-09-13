# Financial Machine Learning Domain Index

> **Status:** RESEARCH / PLANNED. Protocol knowledge for future software—not implemented APIs in this repository.
>
> Brand: **Robber Baron**. This domain is where generic ML becomes **market-honest** ML: labels, leakage, purging, embargo, walk-forward, drift, multiplicity, and the humility to separate prediction from causality.
>
> Companions: [`../06-machine-learning/README.md`](../06-machine-learning/README.md), [`../05-time-series/forecasting.md`](../05-time-series/forecasting.md), [`../00-overview/research-methodology.md`](../00-overview/research-methodology.md), [`../01-architecture/adr/ADR-010-walk-forward-validation.md`](../01-architecture/adr/ADR-010-walk-forward-validation.md).

---

## Simple thesis

Standard sklearn instincts (shuffle, accuracy, unlimited feature shopping) destroy financial research. Robber Baron’s financial ML docs encode the **constraints** that keep forecasts from becoming fiction.

> **IMPORTANT**
> Conceptual citations to López de Prado (2018) and related literature appear as *name/year pointers* for ideas such as triple-barrier labeling, meta-labeling, and purged CV. This repository does **not** copy book text, tables, or proprietary formulations.

---

## Documents

| Page | Focus |
|------|-------|
| [financial-ml-overview.md](07-financial-machine-learning/financial-ml-overview) | Map of the discipline |
| [labels.md](07-financial-machine-learning/labels) | Triple-barrier, meta-labeling (conceptual) |
| [features.md](07-financial-machine-learning/features) | PIT feature craft |
| [leakage.md](07-financial-machine-learning/leakage) | Information contamination |
| [purged-cv.md](07-financial-machine-learning/purged-cv) | CV with overlapping labels |
| [embargo.md](07-financial-machine-learning/embargo) | Gaps after purge |
| [walk-forward-validation.md](07-financial-machine-learning/walk-forward-validation) | Time-respecting evaluation |
| [regime-detection.md](07-financial-machine-learning/regime-detection) | Soft regimes for evaluation/features |
| [probability-forecasting.md](07-financial-machine-learning/probability-forecasting) | Probabilistic targets |
| [calibration.md](07-financial-machine-learning/calibration) | Reliability of probabilities |
| [model-drift.md](07-financial-machine-learning/model-drift) | Model performance drift |
| [feature-drift.md](07-financial-machine-learning/feature-drift) | Input distribution drift |
| [overfitting.md](07-financial-machine-learning/overfitting) | Backtest overfitting |
| [multiple-testing.md](07-financial-machine-learning/multiple-testing) | Selection bias / deflated claims |
| [causality-vs-prediction.md](07-financial-machine-learning/causality-vs-prediction) | Different questions |
| [regularization.md](07-financial-machine-learning/regularization) | Capacity control in finance |
| [feature-importance.md](07-financial-machine-learning/feature-importance) | Attribution hazards |
| [reinforcement-learning.md](07-financial-machine-learning/reinforcement-learning) | Honest RL difficulties |

---

## Pipeline sketch (PLANNED)

```mermaid
flowchart TD
  A[PIT data] --> B[Features]
  A --> C[Labels]
  B --> D[Model zoo]
  C --> D
  D --> E[Purged / embargoed walk-forward]
  E --> F[Calibration / drift monitors]
  F --> G[Archive + decide]
  G --> H[Strategy / MC / risk - separate]
```

---

*Finance does not forgive shuffled folds.*

<!-- SUBSTANTIVE_EXPANSION -->

---

## Extended Simple Level

README is easy to underestimate because it sounds like process rather than math. In Robber Baron it is load-bearing: without this discipline, every fancy model becomes a story generator.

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

When a research result involving **README** is submitted:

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

This page (`docs/07-financial-machine-learning/README.md`) should be treated as binding RESEARCH intent for future Robber Baron software gates.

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
