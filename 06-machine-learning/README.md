# Machine Learning Domain Index

> **Status:** RESEARCH / PLANNED. No trained models, training loops, or inference servers exist in this repository yet.
>
> Brand: **Robber Baron**. ML produces **forecast structure**, not trade oracles—see [`../01-architecture/adr/ADR-008-ml-as-forecast-not-trade-oracle.md`](../01-architecture/adr/ADR-008-ml-as-forecast-not-trade-oracle.md).
>
> Companions: [`../04-statistics/README.md`](../04-statistics/README.md), [`../05-time-series/README.md`](../05-time-series/README.md), [`../07-financial-machine-learning/README.md`](../07-financial-machine-learning/README.md).

---

## Simple thesis

Machine learning estimates flexible maps from features to predictive distributions (or functionals). Flexibility multiplies both signal extraction and self-deception. In Robber Baron, every algorithm page is a **hypothesis class** with known failure modes—not a product feature checkbox.

> **IMPORTANT**
> Implementation status for all models below: **PLANNED**. Literature citations are name/year anchors only.

---

## How to read algorithm pages

Each dedicated algorithm page includes:

What it is · math intuition · core equations · strengths · weaknesses · financial applications · failure modes · feature requirements · training considerations · validation · interpretation · computational cost · Robber Baron use case (**PLANNED**) · implementation status **PLANNED**.

Levels: Simple / Practical / Mathematical woven through sections. Callouts mark finance-specific hazards.

---

## Overview & learning problems

| Document | Focus |
|----------|-------|
| [machine-learning-overview.md](06-machine-learning/machine-learning-overview) | Taxonomy, leakage, baselines |
| [supervised-learning.md](06-machine-learning/supervised-learning) | Labeled prediction |
| [unsupervised-learning.md](06-machine-learning/unsupervised-learning) | Structure without labels |
| [classification.md](06-machine-learning/classification) | Discrete targets |
| [regression.md](06-machine-learning/regression) | Continuous targets |
| [ensembles.md](06-machine-learning/ensembles) | Combining models |
| [model-selection.md](06-machine-learning/model-selection) | Choosing among hypotheses |
| [feature-selection.md](06-machine-learning/feature-selection) | Choosing among inputs |

## Algorithms

| Document | Class |
|----------|-------|
| [naive-bayes.md](06-machine-learning/naive-bayes) | Generative classifier |
| [logistic-regression.md](06-machine-learning/logistic-regression) | Linear classifier / probability |
| [knn.md](06-machine-learning/knn) | Instance-based |
| [decision-trees.md](06-machine-learning/decision-trees) | Recursive partitions |
| [random-forests.md](06-machine-learning/random-forests) | Bagged trees |
| [svm.md](06-machine-learning/svm) | Margins / kernels |
| [lasso.md](06-machine-learning/lasso) | \(\ell_1\) linear |
| [ridge.md](06-machine-learning/ridge) | \(\ell_2\) linear |
| [elastic-net.md](06-machine-learning/elastic-net) | Mixed penalties |
| [gradient-boosting.md](06-machine-learning/gradient-boosting) | Boosted trees / stages |
| [neural-networks.md](06-machine-learning/neural-networks) | Deep nets |
| [transformers.md](06-machine-learning/transformers) | Attention sequence models |
| [time-series-foundation-models.md](06-machine-learning/time-series-foundation-models) | TimesFM, Chronos, Moirai, PatchTST, iTransformer, N-BEATS, N-HiTS |

---

## Non-negotiable baselines

Before claiming deep/foundation-model wins, RESEARCH must compare against:

- Historical mean / naive seasonal  
- ARIMA / ARMA ([`../05-time-series/arma.md`](../05-time-series/arma.md))  
- GARCH vol where relevant ([`../05-time-series/garch.md`](../05-time-series/garch.md))  
- Linear / ridge / logistic ([`ridge.md`](06-machine-learning/ridge), [`logistic-regression.md`](06-machine-learning/logistic-regression))  
- Simple tree ensembles when tabular  

Foundation models do **not** automatically beat classical methods—especially under financial non-stationarity. See [`time-series-foundation-models.md`](06-machine-learning/time-series-foundation-models).

---

## Finance-specific ML discipline

Leakage, purged CV, embargo, meta-labeling concepts, drift—documented in [`../07-financial-machine-learning/README.md`](../07-financial-machine-learning/README.md).

---

*Flexible functions. Rigid honesty. Planned code—present discipline.*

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

This page (`docs/06-machine-learning/README.md`) should be treated as binding RESEARCH intent for future Robber Baron software gates.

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
