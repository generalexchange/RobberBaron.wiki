# Retrieval-Augmented Generation (RAG)

> **Status:** RESEARCH / PLANNED. Implementation status: **PLANNED**.
>
> Brand: **Robber Baron**. Companions: [`cag.md`](08-rag-cag/cag), [`embeddings.md`](08-rag-cag/embeddings), [`vector-search.md`](08-rag-cag/vector-search), [`document-processing.md`](08-rag-cag/document-processing), [`retrieval-evaluation.md`](08-rag-cag/retrieval-evaluation), [`llm-role.md`](08-rag-cag/llm-role), [`financial-context.md`](08-rag-cag/financial-context).

---

## What it is

**RAG** retrieves relevant chunks from a knowledge store and conditions an LLM (or a structured consumer) on those chunks when answering a query. It reduces—but does not eliminate—hallucination risk by grounding generation in cited passages.

---

## Simple View

Instead of asking a model to remember the world, give it the right pages at question time. Robber Baron will use RAG for research navigation, thesis drafting assist, and linking filings to tickers—not for inventing fair values.

---

## Practical View

### Pipeline stages (PLANNED)

1. Ingest & version documents ([`document-processing.md`](08-rag-cag/document-processing))  
2. Chunk with metadata (ticker, asof, source)  
3. Embed ([`embeddings.md`](08-rag-cag/embeddings))  
4. Index ([`vector-search.md`](08-rag-cag/vector-search))  
5. Query rewrite / hybrid lexical+vector retrieve  
6. Rerank  
7. Generate with mandatory citations  
8. Evaluate retrieval & faithfulness ([`retrieval-evaluation.md`](08-rag-cag/retrieval-evaluation))  

### Finance-specific constraints

- **Point-in-time:** a 2020 query must not retrieve a 2021 10-K  
- **Privilege:** internal vs public corpora separated  
- **No numeric invention:** generators forbidden from fabricating prices/Sharpes  

> **WARNING**
> RAG can still retrieve the wrong chunk confidently. Citation ≠ correctness.

---

## Mathematical View

Retrieve top-\(k\) by score \(s(q,d_i)\) (cosine on embeddings, BM25, or learned). Generation consumes \((q,d_{(1)},\ldots,d_{(k)})\). Evaluation: recall@k, nDCG, faithfulness metrics—human labels scarce → careful protocols.

---

## Strengths / weaknesses / failure modes

**Strengths:** Fresh knowledge without full retrain; audit trail via citations.  
**Weaknesses:** Chunking artifacts; retrieval misses; prompt injection via docs; cost/latency.  
**Failure modes:** future-doc leakage; ticker mis-association; letting LLM override quant outputs.

## Robber Baron use case (PLANNED)

**Intent:** Research copilot and context features for analysts; retrieved text IDs attached to research results; never sole source of numeric forecasts.

**Implementation status:** **PLANNED**.

---

## Related pages

- [`cag.md`](08-rag-cag/cag)  
- [`research-context.md`](08-rag-cag/research-context)  

---

*Fetch the page. Cite the page. Compute the number with math.*

<!-- SUBSTANTIVE_EXPANSION -->

---

## Extended Simple Level

rag is easy to underestimate because it sounds like process rather than math. In Robber Baron it is load-bearing: without this discipline, every fancy model becomes a story generator.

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

When a research result involving **rag** is submitted:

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

This page (`docs/08-rag-cag/rag.md`) should be treated as binding RESEARCH intent for future Robber Baron software gates.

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
