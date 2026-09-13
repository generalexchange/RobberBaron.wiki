# Similarity Search (Historical Market States)

> **Status:** RESEARCH / PLANNED. Implementation status: **PLANNED**.
>
> Brand: **Robber Baron**. Companions: [`vector-search.md`](08-rag-cag/vector-search), [`embeddings.md`](08-rag-cag/embeddings), [`../06-machine-learning/knn.md`](../06-machine-learning/knn.md), [`association-clustering.md`](08-rag-cag/association-clustering), [`../05-time-series/forecasting.md`](../05-time-series/forecasting.md), [`../07-financial-machine-learning/leakage.md`](../07-financial-machine-learning/leakage.md).

---

## What it is

**Similarity search** over historical market states finds past times when descriptors of the world looked like today—vol surfaces sketches, factor exposures, cross-asset returns signatures, liquidity markers—then uses those analogs for narrative context and, carefully, for nonparametric forecast hints.

---

## Simple View

“When have we seen a market rhyme with this moment?” Rhymes are not repetitions. Analogs educate; they do not entitle.

> **WARNING**
> Neighbor outcomes must be measured strictly *after* the neighbor’s timestamp, and neighbors must be selected using only information available at query time \(t\). Including the analog’s future path in the distance feature is leakage.

---

## Practical View

### State vector design

- Trailing returns at multiple horizons  
- Trailing vol / GARCH \(\sigma_t\)  
- Cross-sectional dispersion  
- Rate/level factors  
- Optional text embedding of contemporaneous context  

Normalize causally. Store `state_asof` for every vector.

### Uses

| Use | Honesty bar |
|-----|-------------|
| Analyst UI “similar weeks” | Show dates + what matched |
| Nonparametric forecast | Walk-forward vs ARIMA/naive |
| Regime storytelling | Soft, cited |
| Risk stress picking | Analogs as scenario seeds for MC |

### Distance choices

Euclidean/cosine on scaled states; Mahalanobis with shrunk \(\Sigma\); learned metrics (**PLANNED** RESEARCH). High-\(d\) states need PCA/autoencoder compression evaluated for analog quality—not aesthetics.

---

## Mathematical View

Query state \(s_t\); library \(\{s_u\}_{u<t-\tau}\) with embargo \(\tau\) to avoid trivial adjacency. Neighbors \(N_k(t)\). Analog forecast example:

\[
\hat P_{t,h} = \mathrm{agg}\big(\{Y_{u+h}: u\in N_k(t)\}\big)
\]

with \(\mathrm{agg}\) empirical distribution or weighted kernel. Score with proper rules against classical baselines.

---

## Strengths / weaknesses / failure modes

**Strengths:** Interpretable; nonparametric; good UI.  
**Weaknesses:** Curse of dimensionality; rare crises underrepresented; false rhymes.  
**Failure modes:** no embargo; looking at neighbor P&L that overlaps query; cherry-picking \(k\) after seeing outcomes.

## Feature requirements / training / validation / cost

**Features:** PIT state builders.  
**Training:** mostly index build; metric learning optional.  
**Validation:** analog forecast skill + human relevance samples.  
**Cost:** index build moderate; queries depend on ANN.

## Robber Baron use case (PLANNED)

**Intent:** Market-state similarity service shared with k-NN analog forecasts; UI + optional forecast candidate that must clear baseline gates.

**Implementation status:** **PLANNED**.

---

## Related pages

- [`anomaly-detection.md`](08-rag-cag/anomaly-detection)  
- [`../07-financial-machine-learning/regime-detection.md`](../07-financial-machine-learning/regime-detection.md)  

---

*Rhymes instruct. They do not guarantee the next verse.*

<!-- SUBSTANTIVE_EXPANSION -->

---

## Extended Simple Level

similarity search is easy to underestimate because it sounds like process rather than math. In Robber Baron it is load-bearing: without this discipline, every fancy model becomes a story generator.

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

When a research result involving **similarity search** is submitted:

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

This page (`docs/08-rag-cag/similarity-search.md`) should be treated as binding RESEARCH intent for future Robber Baron software gates.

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
