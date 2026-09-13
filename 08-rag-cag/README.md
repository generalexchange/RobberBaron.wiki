# RAG / CAG Domain Index

> **Status:** RESEARCH / PLANNED. No vector database, embedding service, or LLM orchestration ships in this repository yet.
>
> Brand: **Robber Baron**. Context systems enrich quantitative work with documents and historical analogs. They do **not** replace numeric forecast engines—see [`llm-role.md`](08-rag-cag/llm-role) and [`../01-architecture/adr/ADR-008-ml-as-forecast-not-trade-oracle.md`](../01-architecture/adr/ADR-008-ml-as-forecast-not-trade-oracle.md).
>
> Companions: [`../07-financial-machine-learning/features.md`](../07-financial-machine-learning/features.md), [`../06-machine-learning/transformers.md`](../06-machine-learning/transformers.md), [`../02-floppydisk/README.md`](../02-floppydisk/README.md).

---

## Simple thesis

Markets are numbers wrapped in narratives, filings, research, and prior episodes. **RAG** (retrieval-augmented generation) fetches relevant text for an LLM to condition on. **CAG** (context-augmented generation / cached-context patterns—see [`cag.md`](08-rag-cag/cag)) emphasizes curated or preloaded context. **Similarity search** finds historical market *states* akin to today. Association and anomaly modules structure that memory.

> **IMPORTANT**
> LLMs assist interpretation and retrieval. They are not numerical oracles. Prices, risks, and trade theses that claim numbers must cite quantitative pipelines.

---

## Documents

| Page | Focus |
|------|-------|
| [rag.md](08-rag-cag/rag) | Retrieval-augmented generation |
| [cag.md](08-rag-cag/cag) | Context-augmented / cached context patterns |
| [embeddings.md](08-rag-cag/embeddings) | Vector representations |
| [vector-search.md](08-rag-cag/vector-search) | ANN indexes & query |
| [similarity-search.md](08-rag-cag/similarity-search) | Historical market-state analogs |
| [document-processing.md](08-rag-cag/document-processing) | Ingest, chunk, PIT |
| [retrieval-evaluation.md](08-rag-cag/retrieval-evaluation) | Was retrieval useful? |
| [financial-context.md](08-rag-cag/financial-context) | Market-specific corpora |
| [research-context.md](08-rag-cag/research-context) | Internal research memory |
| [llm-role.md](08-rag-cag/llm-role) | Assistive, not oracle |
| [association-clustering.md](08-rag-cag/association-clustering) | Grouping contexts/states |
| [anomaly-detection.md](08-rag-cag/anomaly-detection) | Odd documents & states |

---

## Planned flow

```mermaid
flowchart LR
  A[Docs / states] --> B[Process + embed]
  B --> C[Vector index]
  C --> D[Retrieve]
  D --> E[LLM assist / analog features]
  E --> F[Human + quant engines]
```

---

*Retrieve context. Compute numbers elsewhere. Keep the boundary sacred.*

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

This page (`docs/08-rag-cag/README.md`) should be treated as binding RESEARCH intent for future Robber Baron software gates.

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
