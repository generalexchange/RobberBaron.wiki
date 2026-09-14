# Robber Baron Data Contract (Floppydisk → Robber Baron)

> **Status:** Architectural intent — **PLANNED** integration  
> **Brand:** Robber Baron  
> **Scope:** Interface boundary only; does **not** duplicate full Floppydisk encyclopedia  
> **Companions:** [`data-layer.md`](data-layer), [`canonical-market-state.md`](canonical-market-state), [`point-in-time-data.md`](point-in-time-data), [`../01-architecture/general-exchange-integration.md`](01-architecture/general-exchange-integration)

---

## Executive Summary

This document specifies the **minimum contract** Robber Baron expects from **Floppydisk** (**EXTERNAL**) when consuming market data, context, and provenance. It is the **downstream interface** from prompt §35: what must cross the boundary so Robber Baron can compute forecasts, simulate strategies, and archive research **without owning ingestion**.

Full Floppydisk internals live in [`README.md`](README) and sibling chapters—**read those for depth**; read **this page** for the Robber Baron consumption surface.

> **PLANNED**  
> No adapter code exists in this repository. Field names below are **contract targets**, not live API schemas.

---

## Boundary Principle

```text
Floppydisk answers:  What was knowable at time t?
Robber Baron answers: What does that imply under uncertainty?
```

Robber Baron **must not**:

- Re-ingest vendor feeds as shadow source of truth  
- Rewrite PIT clocks for convenience  
- Train on General.exchange UI projections  

See: [`../01-architecture/adr/ADR-001-floppydisk-data-layer.md`](01-architecture/adr/ADR-001-floppydisk-data-layer).

---

## Contract Layers

```mermaid
flowchart TB
  subgraph FD["Floppydisk EXTERNAL"]
    RAW[Normalized stores]
    PIT[PIT access layer]
    CMS[Canonical market state]
    PROV[Provenance + version pins]
    QUAL[Quality flags]
    CTX[Context RAG/CAG optional]
  end

  subgraph RB["Robber Baron PLANNED"]
    ADAPT[Adapter validates contract]
    FEAT[Feature engine]
    RES[Research archive]
  end

  RAW --> PIT
  PIT --> CMS
  PROV --> ADAPT
  QUAL --> ADAPT
  CMS --> ADAPT
  CTX --> ADAPT
  ADAPT --> FEAT --> RES
```

---

## Required Payload Families

### 1. Identity & symbology

| Field | Requirement |
|-------|-------------|
| `instrument_id` | Stable Floppydisk canonical ID |
| `as_of_symbols` | PIT symbol mapping |
| `venue_id` | Where observation occurred |
| `asset_class` | Equity, option, future, FX, … |
| `currency` | Quote / settlement currency |

**Failure if missing:** features attach to wrong entity; backtests inherit survivorship errors.

---

### 2. Temporal fields (mandatory)

Every record carries **both**:

| Field | Meaning |
|-------|---------|
| `event_time` | When the market event occurred (UTC normalized) |
| `availability_time` | When this observation was knowable to research consumers |

Robber Baron filters with **`availability_time ≤ decision_time`**. See [`point-in-time-data.md`](point-in-time-data), [`../27-institutional-quant/temporal-correctness.md`](27-institutional-quant/temporal-correctness).

> **WARNING**  
> Using `event_time` alone for daily bars without session rules is a **lookahead** vector.

---

### 3. Dataset version pin

| Field | Requirement |
|-------|-------------|
| `dataset_version_id` | Immutable pin (hash or semver) |
| `effective_from` / `effective_to` | Validity window |
| `revision_of` | Pointer if superseded |

Robber Baron archives **`dataset_version_id`** on every research result ([`data-versioning.md`](data-versioning)).

---

### 4. Provenance block

Minimum metadata:

```json
{
  "source_vendor": "string",
  "ingest_batch_id": "string",
  "normalization_spec_version": "string",
  "lineage_parent_ids": ["string"]
}
```

Disputes resolve against provenance—not narrative.

---

### 5. Quality signals

| Field | Use in Robber Baron |
|-------|---------------------|
| `quality_tier` | Enum: e.g., `research`, `indicative`, `broken` |
| `flags[]` | Stale quote, crossed market, halt, imputed |
| `coverage_ratio` | Optional completeness scalar |

Research runs declare **`min_quality_tier`** in config (**PLANNED**). See [`data-quality.md`](data-quality).

---

### 6. Canonical market state (CMS) snapshot

For decision time \(t\), Floppydisk supplies a **CMS** bundle:

| Component | Description |
|-----------|-------------|
| `prices` | PIT marks (last, mid, official close policy) |
| `corporate_actions` | Applied as-of \(t\) |
| `option_chain_ref` | Optional pointer to chain snapshot |
| `reference_data` | Shares outstanding, multipliers, tick size |

Robber Baron features **must** declare which CMS fields they consume ([`canonical-market-state.md`](canonical-market-state)).

---

### 7. Feature-ready extracts (optional)

Floppydisk may ship **pre-computed features**; Robber Baron may **recompute** for audit. If consumed:

| Requirement | Reason |
|-------------|--------|
| Feature spec hash | Reproducibility |
| Input CMS version | Traceability |
| PIT proof | Same availability rules |

Duplication is acceptable; **clock disagreement** is not.

---

### 8. Context / RAG payloads (optional)

Text chunks for [`../08-rag-cag/`](08-rag-cag/) must include:

- `document_id`, `chunk_id`  
- `availability_time` ( filing date / publish time )  
- `retrieval_embedding_version` (if pre-embedded )  

Robber Baron RAG queries **filter** `availability_time ≤ t`.

---

## API Shape (Conceptual — PLANNED)

Not a live OpenAPI file. Logical operations:

| Operation | Returns |
|-----------|---------|
| `get_cms(instrument_ids, as_of)` | CMS snapshot |
| `get_series(spec, start, end, pit=true)` | Time series with availability filter |
| `get_option_chain(chain_id, as_of)` | PIT chain |
| `pin_dataset(version_id)` | Freeze for backtest |
| `get_provenance(record_id)` | Lineage graph |

Transport (gRPC, REST, Arrow IPC) is **TBD**—contract semantics precede wire format.

---

## Validation Rules (Adapter — PLANNED)

Robber Baron adapter **rejects** batches if:

1. Any row missing `availability_time`  
2. `availability_time < event_time` without documented latency class  
3. `dataset_version_id` unpinned in backtest mode  
4. `quality_tier` below run config threshold  
5. Symbology unresolved at `as_of`  
6. CMS internal inconsistency (e.g., negative bid > ask unflagged)  

Rejections are **logged**, not silently coerced.

---

## Failure Modes

| Failure | Symptom | Mitigation |
|---------|---------|------------|
| **Clock inversion** | Future data in features | Adapter hard fail |
| **Version drift** | Irreproducible backtest | Pin + archive |
| **Shadow ingest in RB** | Two truths | Forbidden by architecture |
| **Quality ignored** | Alpha from bad ticks | Tier gates |
| **CMS partial** | Feature nulls treated as zero | Explicit missingness encoding |
| **Context leakage** | RAG uses tomorrow's filing | PIT filter on chunks |

---

## What Robber Baron Returns (Upstream — None)

Floppydisk does **not** consume Robber Baron forecasts by default. Research artifacts flow **laterally** to archives and **downstream** to General.exchange—not back into vendor ingestion.

---

## Robber Baron Integration (PLANNED)

| Stage | Contract touchpoint |
|-------|---------------------|
| Feature engineering | CMS + series ops |
| Model training | Pinned dataset + quality tier |
| Backtest | Immutable version + provenance in archive |
| Monte Carlo | Starting state from CMS |
| Validation | Re-play with same pin to verify |
| Monitoring | Live feed quality degradation alerts |

**Implementation status:** **PLANNED**.

---

## Non-Goals (This Contract)

- Full Floppydisk vendor catalog ([`data-layer.md`](data-layer))  
- Entity resolution algorithms inside Robber Baron  
- User-facing market data UX (General.exchange)  
- Brokerage execution feeds  

---

## Related Pages

- [`data-layer.md`](data-layer) — responsibilities split  
- [`historical-data.md`](historical-data) — research vs convenience  
- [`data-provenance.md`](data-provenance)  
- [`../03-market-data/README.md`](03-market-data/README)  
- [`../01-architecture/service-boundaries.md`](01-architecture/service-boundaries)  
- [`../01-architecture/adr/ADR-009-point-in-time-data.md`](01-architecture/adr/ADR-009-point-in-time-data)  

---

## References

- Internal: GOD prompt §35; ADR-001, ADR-009.  
- Temporal correctness: [`../27-institutional-quant/temporal-correctness.md`](27-institutional-quant/temporal-correctness).  
- Data lineage: [`../27-institutional-quant/data-lineage.md`](27-institutional-quant/data-lineage).

---

## Status Block

| Field | Value |
|-------|-------|
| Brand | Robber Baron |
| Floppydisk | EXTERNAL |
| Contract status | PLANNED |
| Duplicates full Floppydisk docs | No — boundary only |

---

*The contract is the handshake: Floppydisk keeps time honest; Robber Baron keeps math honest.*
