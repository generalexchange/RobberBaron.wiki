# Financial Context

> **Status:** RESEARCH / PLANNED. Implementation status: **PLANNED**.
>
> Brand: **Robber Baron**. Companions: [`document-processing.md`](08-rag-cag/document-processing), [`rag.md`](08-rag-cag/rag), [`similarity-search.md`](08-rag-cag/similarity-search), [`../03-market-data/README.md`](../03-market-data/README.md), [`../07-financial-machine-learning/features.md`](../07-financial-machine-learning/features.md).

---

## Simple View

**Financial context** is the market-facing corpus and state memory: filings, transcripts, central-bank text, vendor news, exchange notices, and structured descriptors linked to instruments. It exists to situate quantitative forecasts—not to replace them.

---

## Practical View — Corpus classes

| Class | PIT sensitivity |
|-------|-----------------|
| Regulatory filings | High — acceptance vs dissemination |
| Earnings transcripts | High — embargoes |
| News wires | High — revision/deletion |
| Research notes | Privilege + timing |
| Static reference | Lower — still version |

### Linkage

Every chunk should try to bind to instrument ids used by Floppydisk. Failures go to a review queue—not silent drops into “global market vibes.”

---

## Mathematical View

Context features may enter models as embeddings \(e_t\) concatenated/gated with numeric \(\phi_t\). Evaluate incremental forecast skill with purged walk-forward—text can easily overfit narratives.

---

## Failure modes / Robber Baron

**Failure modes:** look-ahead in news timestamps; duplicate wires; LLM summarizing into fake EPSsurprises.  
**Robber Baron use case (PLANNED):** financial corpus packs + retrieval filters by instrument and `asof`.  
**Implementation status:** **PLANNED**.

---

## Related pages

- [`research-context.md`](08-rag-cag/research-context)  
- [`llm-role.md`](08-rag-cag/llm-role)  

---

*Market words have clocks. Respect them.*

<!-- SUBSTANTIVE_EXPANSION -->

---

## Extended Simple Level

financial context is easy to underestimate because it sounds like process rather than math. In Robber Baron it is load-bearing: without this discipline, every fancy model becomes a story generator.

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

When a research result involving **financial context** is submitted:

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

This page (`docs/08-rag-cag/financial-context.md`) should be treated as binding RESEARCH intent for future Robber Baron software gates.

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
