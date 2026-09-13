# Embeddings

> **Status:** RESEARCH / PLANNED. Implementation status: **PLANNED**.
>
> Brand: **Robber Baron**. Companions: [`vector-search.md`](08-rag-cag/vector-search), [`rag.md`](08-rag-cag/rag), [`similarity-search.md`](08-rag-cag/similarity-search), [`../06-machine-learning/transformers.md`](../06-machine-learning/transformers.md), [`../06-machine-learning/knn.md`](../06-machine-learning/knn.md).

---

## What it is

An **embedding** maps an object (text chunk, market-state vector, mixed modality) to \(\mathbb{R}^d\) so that geometry approximates semantic or statistical similarity.

---

## Simple View

Turn messy things into points so “near” means “related.” Related ≠ predictive. Related ≠ true.

---

## Practical View

| Object | Embedding approach |
|--------|--------------------|
| Text | Transformer encoders / vendor models (**PLANNED** choice TBD) |
| Market states | Learned encoders or handcrafted normalized feature vectors |
| Mixed | Early/late fusion RESEARCH |

**Requirements:** version embedding model id with every index; re-embed on model change; PIT filters apply before embed.

---

## Mathematical View

Encoder \(e_\theta\); similarity \(\cos(u,v)=\frac{u^\top v}{\|u\|\|v\|}\) or learned metrics. Contrastive pretraining pulls positives together—positives defined carefully (same event? same ticker? same regime?) to avoid junk geometry.

---

## Strengths / weaknesses / failure modes

**Strengths:** Unified retrieval substrate.  
**Weaknesses:** Opaque; domain shift; dimension curse for k-NN.  
**Failure modes:** embedding future text; mixing adjusted/unadjusted descriptions; assuming cosine stability across model versions.

## Training / validation / cost

Domain adaptation optional; evaluate via retrieval metrics and analog forecast skill. Cost: encode-heavy at ingest; query encode cheap.

## Robber Baron use case (PLANNED)

**Intent:** Dual embedding spaces—document and market-state—linked by metadata, not naively forced into one geometry without evaluation.

**Implementation status:** **PLANNED**.

---

## Related pages

- [`vector-search.md`](08-rag-cag/vector-search)  
- [`association-clustering.md`](08-rag-cag/association-clustering)  

---

*Geometry is a metaphor that must earn its keep.*

<!-- SUBSTANTIVE_EXPANSION -->

---

## Extended Simple Level

embeddings is easy to underestimate because it sounds like process rather than math. In Robber Baron it is load-bearing: without this discipline, every fancy model becomes a story generator.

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

When a research result involving **embeddings** is submitted:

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

This page (`docs/08-rag-cag/embeddings.md`) should be treated as binding RESEARCH intent for future Robber Baron software gates.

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
