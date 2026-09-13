# Floppydisk Data Layer

> **Document status:** Architectural intent for how Robber Baron consumes Floppydisk  
> **Implementation status:** Floppydisk integration **PLANNED**; domain concepts below are timeless  
> **Brand:** Robber Baron

---

## Purpose

Floppydisk is the **data + context layer** for Robber Baron. This chapter explains what that means, what Robber Baron expects from Floppydisk, and what Robber Baron must never pretend to own.

### Three levels

| Level | Focus |
|-------|-------|
| **L1** | Why a dedicated data layer exists |
| **L2** | Planned responsibilities and interfaces |
| **L3** | Failure modes when the layer is bypassed |

---

## 1. L1 — Intuition

Markets generate more claims than truths. Vendors revise, symbols change meaning, sessions disagree, and text corpora hallucinate certainty. **Floppydisk’s job** is to turn the world’s noisy claims into **curated, versioned, point-in-time-accessible** knowledge. **Robber Baron’s job** is to compute on that knowledge without laundering its clocks.

> **Callout:** Floppydisk answers *what was knowable*. Robber Baron answers *what that implies under uncertainty*.

---

## 2. L2 — Planned layer responsibilities

```mermaid
flowchart TB
  subgraph World["Outside"]
    EX[Exchanges / venues]
    VD[Vendors]
    NEWS[Filings / news / research text]
  end

  subgraph Floppydisk["Floppydisk PLANNED"]
    ING[Ingest + normalize]
    MASTER[Instrument / entity master]
    HIST[Historical stores]
    PIT[Point-in-time access]
    Q[Quality signals]
    VER[Dataset versions]
    CTX[Context / RAG / CAG]
    PROV[Provenance graph]
  end

  subgraph RB["Robber Baron PLANNED"]
    USE[Consume PIT + context]
  end

  EX --> ING
  VD --> ING
  NEWS --> CTX
  ING --> MASTER --> HIST --> PIT
  HIST --> Q
  HIST --> VER
  ING --> PROV
  CTX --> PIT
  PIT --> USE
  Q --> USE
  VER --> USE
  PROV --> USE
```

| Responsibility | Floppydisk | Robber Baron |
|----------------|------------|--------------|
| Vendor relationships & raw retention | Owns | Does not own |
| Symbology / entity resolution at source | Owns | May apply research policies on top |
| PIT APIs | Owns | Consumes |
| Feature math / ML / MC | Does not own | Owns |
| Product UX | Does not own | Does not own (General.exchange) |

---

## 3. What Robber Baron expects to receive

### 3.1 Market & reference data

- Prices, yields, volumes, curves, chains — as available by asset class  
- Corporate actions with announcement and effective semantics  
- Instrument master fields (multipliers, tick sizes, expiries, underlyers)  
- Calendars and session definitions  

### 3.2 Clocks and revisions

- `as_of` / event time  
- `available_at`  
- `revision_id` / vendor version  
- Dataset / snapshot version  

### 3.3 Quality & provenance

- Gap flags, outlier flags, suspected misprints  
- Source lineage sufficient to audit a research result  

### 3.4 Context bundles

- Retrieved passages or structured context with citations and `available_at`  
- Clear separation between hard market facts and soft narrative context  

---

## 4. L3 — Implications of the boundary

| If you… | Then… |
|---------|-------|
| Bypass Floppydisk for a “quick CSV” | Provenance dies; results become irreproducible folklore |
| Let Robber Baron mutate history in place | Two truths emerge; audits fail |
| Treat context as prices | Soft signals overwrite hard state |
| Ignore quality flags | Models learn vendor bugs as alpha |

> **Invariant:** Every Robber Baron research result should cite Floppydisk dataset/version identifiers.

---

## 5. Planned integration modes

| Mode | Use | Notes |
|------|-----|-------|
| Historical batch PIT extract | Research / walk-forward | Preferred for reproducibility |
| Snapshot query by `(universe, as_of, available_at)` | Canonical state builds | Core contract |
| Incremental feed | Nearline features (**PLANNED**) | Must reconcile to batch |
| Context query | RAG/CAG bundles | Clocked and cited |

---

## 6. Related chapters

- [canonical-market-state.md](02-floppydisk/canonical-market-state)  
- [historical-data.md](02-floppydisk/historical-data)  
- [point-in-time-data.md](02-floppydisk/point-in-time-data) — **required reading**  
- [data-provenance.md](02-floppydisk/data-provenance)  
- [data-quality.md](02-floppydisk/data-quality)  
- [data-versioning.md](02-floppydisk/data-versioning)  
- [../01-architecture/adr/ADR-001-floppydisk-data-layer.md](../01-architecture/adr/ADR-001-floppydisk-data-layer.md)  

---

*The data layer is not a detail. It is the ground Robber Baron stands on.*
