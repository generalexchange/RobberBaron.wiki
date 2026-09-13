# Anomaly Detection

> **Status:** RESEARCH / PLANNED. Implementation status: **PLANNED**.
>
> Brand: **Robber Baron**. Companions: [`similarity-search.md`](08-rag-cag/similarity-search), [`association-clustering.md`](08-rag-cag/association-clustering), [`../07-financial-machine-learning/feature-drift.md`](../07-financial-machine-learning/feature-drift.md), [`../04-statistics/robust-statistics.md`](../04-statistics/robust-statistics.md), [`../03-market-data/tick-data.md`](../03-market-data/tick-data.md), [`document-processing.md`](08-rag-cag/document-processing).

---

## What it is

**Anomaly detection** flags objects—prints, bars, documents, embedding points, state vectors—that deviate from a reference notion of normal. In Robber Baron it is primarily a **quality and attention** tool: bad ticks, broken feeds, unprecedented states, weird filings—not an autopilot alpha switch.

---

## Simple View

Something looks off. Maybe it is a fat finger. Maybe it is the start of a crisis. Anomaly systems should page humans and QC pipelines first, not silently mint trades.

> **IMPORTANT**
> Crisis days are anomalies *and* economically central. Filtering them from research without a declared policy biases risk views.

---

## Practical View

### Layers

| Layer | Examples |
|-------|----------|
| Data QC | Price jumps vs prior close bounds; negative volumes |
| Feature space | Isolation forest / LOF / robust Mahalanobis on \(\phi_t\) |
| Embedding space | Distance to corpus centroid / NN radius |
| Document | Duplicate storms; empty OCR; language outliers |
| Forecast residual | Standardized residual extremes after GARCH |

### Actions (PLANNED)

- Quarantine data  
- Alert on-call research  
- Tag states for stress libraries  
- Never auto-flip strategy mode solely on anomaly score without policy  

---

## Mathematical View

Score \(a(x)\) high means atypical under model \(P_{\mathrm{ref}}\). Density-level sets, reconstruction error (autoencoders), or isolation path lengths (Isolation Forest—Liu et al. name-level). Thresholds via quantile policy on trailing windows (causal).

---

## Strengths / weaknesses / failure modes

**Strengths:** Catches feed breaks early; builds stress catalogs.  
**Weaknesses:** Threshold hell; non-stationary “normal”; alert fatigue.  
**Failure modes:** treating every anomaly as signal; fitting anomaly model with future windows; suppressing true crash samples silently.

## Feature requirements / training / validation / cost

**Features:** QC-relevant raw + state vectors.  
**Training:** refit trailing; version detectors.  
**Validation:** labeled feed incidents precision/recall; careful with rare events.  
**Cost:** low to moderate.

## Robber Baron use case (PLANNED)

**Intent:** Anomaly service spanning Floppydisk QC and market-state oddity flags; feeds similarity “unprecedented” UI; blocked from sole trade authority.

**Implementation status:** **PLANNED**.

---

## Related pages

- [`../02-floppydisk/data-quality.md`](../02-floppydisk/data-quality.md)  
- [`llm-role.md`](08-rag-cag/llm-role)  
- [`../07-financial-machine-learning/model-drift.md`](../07-financial-machine-learning/model-drift.md)  

---

*Flag the strange. Diagnose before you dramatize.*

<!-- SUBSTANTIVE_EXPANSION -->

---

## Extended Simple Level

anomaly detection is easy to underestimate because it sounds like process rather than math. In Robber Baron it is load-bearing: without this discipline, every fancy model becomes a story generator.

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

When a research result involving **anomaly detection** is submitted:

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

This page (`docs/08-rag-cag/anomaly-detection.md`) should be treated as binding RESEARCH intent for future Robber Baron software gates.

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
