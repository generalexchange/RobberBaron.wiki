# Case Study: RAG for Market Context

> **Status:** CONCEPTUAL research narrative  
> **As of:** documentation pass 2026-09  
> **Numbers:** ILLUSTRATIVE / SYNTHETIC — not Robber Baron performance

---

## QUESTION

Can retrieval-augmented generation (RAG) over curated financial documents improve **research context** for Robber Baron analysts without becoming a **trade oracle** or leaking future information?

---

## DATA

- **Corpus (synthetic):** 12,000 chunks from public sources — SEC 10-K/10-Q excerpts, FOMC statement summaries, methodology docs, Robber Baron internal ADRs  
- **Point-in-time index:** each chunk tagged with `published_at`, `as_of`, `source_id`  
- **Query set (evaluation):** 200 analyst questions (50 held out OOS)  
- **Embeddings:** illustrative 768-dim model (**PLANNED** — no live index in repo)

---

## HYPOTHESIS

RAG improves **factual grounding** and **citation coverage** on documentation-style questions vs a bare LLM, but does **not** reliably improve return forecasting or strategy timing; retrieval quality dominates generation quality.

---

## FEATURES

| Feature | Role |
|---------|------|
| Chunk embedding | Retrieval |
| Metadata filters (date, ticker) | Leakage prevention |
| Recency decay | Prioritize recent filings |
| Cross-encoder rerank | Precision@k |
| Citation span | Audit trail |

---

## MODEL

**Pipeline (PLANNED):**

1. Embed query \(q\)  
2. Retrieve top-\(k\) chunks with **hard filter** `published_at ≤ decision_time`  
3. Rerank to top-\(k'\)  
4. Generate answer with **mandatory citations**; abstain if insufficient evidence  
5. Log retrieval set for reproducibility

**Not in scope:** autonomous order generation from RAG output (forbidden without human gate).

---

## BASELINE

1. **Bare LLM** — no retrieval  
2. **Keyword BM25** — no embeddings  
3. **Oracle retrieval** — uses future docs (upper bound / leakage demo only)  
4. **Human analyst** — time-boxed reference (qualitative)

---

## TRAINING

- **No fine-tuning** of base LLM in base narrative (optional later)  
- **Embedding index** built on frozen corpus snapshot `corpus_2024-06-30`  
- **Hyperparams:** \(k=20\), rerank to \(k'=5\), temperature 0.2  
- **Tuning** on dev queries only; OOS queries sealed

---

## VALIDATION

- **Retrieval:** Recall@20, MRR, nDCG on labeled gold passages  
- **Generation:** citation precision (supported claim / total claims)  
- **Leakage audit:** automated tests that post-decision docs never appear  
- **Downstream harm check:** RAG must not increase confident wrong answers vs baseline

---

## BACKTEST

*Not a trading backtest.* **Evaluation metrics (synthetic):**

| System | Recall@20 | Citation precision | Hallucination rate | Latency (s) |
|--------|-----------|--------------------|--------------------|-------------|
| Bare LLM | — | 0.41 | 0.28 | 2.1 |
| BM25 | 0.52 | 0.58 | 0.19 | 0.8 |
| RAG (embed) | 0.71 | 0.76 | 0.11 | 3.4 |
| Oracle (leaky) | 0.89 | 0.84 | 0.09 | 3.2 |

RAG reduces hallucinations on doc-grounded questions; oracle shows leakage inflation.

---

## OOS

- **50 held-out queries** on corpus snapshot `corpus_2024-09-15`  
- **Citation precision OOS:** 0.73 vs 0.76 IS — stable  
- **Failure bucket:** multi-hop macro questions — recall drops to 0.48

---

## MONTE CARLO

- Bootstrap query subsets → distribution of citation precision  
- **Illustrative 95% CI:** [0.68, 0.79]  
- Perturb chunk boundaries ±1 sentence → metric variance ±0.04

---

## RISK

- **Look-ahead leakage** if metadata wrong  
- **Narrative bias** — fluent wrong answers with citations  
- **Corpus poisoning** if unverified sources ingested  
- **Over-reliance** — analysts skip primary sources

---

## SENSITIVITY

| Knob | Effect |
|------|--------|
| \(k\) 10 → 40 | Recall ↑; noise ↑; hallucination ↑ slightly |
| Stricter date filter | Recall ↓; leakage ↓ |
| Abstain threshold ↑ | Coverage ↓; precision ↑ |
| Smaller chunks | Retrieval precision ↑; context fragmentation ↑ |

---

## RESULT

**Conceptual finding:** RAG is a **documentation and provenance amplifier** for Robber Baron research workflows—not a signal generator. Gains appear in **grounded Q&amp;A**, not Sharpe.

---

## LIMITATIONS

- Corpus coverage gaps (private data, fast news)  
- Embeddings miss numerical table structure  
- No causal inference from retrieved text  
- Regulatory: generated text is not investment advice

---

## REPRODUCIBILITY

Log: corpus snapshot hash, embedding model ID, \(k\), reranker version, retrieved chunk IDs, prompt template hash. See [`../08-rag-cag/`](08-rag-cag/), [`../08-rag-cag/retrieval-evaluation.md`](08-rag-cag/retrieval-evaluation).

---

## CONCLUSION

RAG belongs in Robber Baron under **CAG/RAG governance**: point-in-time indexes, citation requirements, abstention, and explicit **non-oracle** policy (ADR-008). Never backtest "LLM alpha" without isolating retrieval from price data.
