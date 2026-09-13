# Data Quality

> **Status:** Concept + **PLANNED** quality signals from Floppydisk into Robber Baron  
> **Brand:** Robber Baron

---

## Purpose

Data quality is the set of properties that make PIT data **fit for quantitative use**: completeness, correctness, consistency, timeliness, and honesty about uncertainty in the data itself.

### Three levels

| Level | Focus |
|-------|-------|
| **L1** | Quality as fitness for research |
| **L2** | Planned signal types and handling |
| **L3** | How “cleaning” creates new bias |

---

## 1. L1 — Intuition

Dirty data is inevitable. Dangerous data is dirty data wearing a clean mask. Floppydisk should surface quality issues; Robber Baron should **consume flags**, not invent silent fixes that differ by notebook.

---

## 2. L2 — Quality dimensions

| Dimension | Questions |
|-----------|-----------|
| Completeness | Missing bars, missing strikes, missing members? |
| Correctness | Misprints, bad ticks, unit errors? |
| Consistency | Cross-source disagreement? Calendar mismatches? |
| Timeliness | Late arrivals vs `available_at` promises? |
| Integrity | Checksums, schema conformance? |
| Honesty | Are gaps labeled or interpolated without disclosure? |

```mermaid
flowchart TB
  RAW[Incoming payloads] --> CHK[Schema / clock checks]
  CHK --> STAT[Statistical / microstructure heuristics]
  STAT --> FLAG[Quality flags]
  FLAG --> PIT[PIT store]
  FLAG --> RB[Robber Baron consumers PLANNED]
```

### Planned Robber Baron handling

| Flag class | Planned behavior |
|------------|------------------|
| Hard invalid | Reject / dead-letter |
| Suspect tick | Exclude from features or winsorize **under versioned policy** |
| Gap | Mask; do not zero-fill returns blindly |
| Stale quote | Mark; options mids may be unusable |
| Partial universe | Record coverage; shrink claims |

---

## 3. L3 — Cleaning hazards

| “Helpful” clean | Hidden cost |
|-----------------|-------------|
| Forward-fill prices | Invents liquidity / hides halts |
| Drop names with gaps | Survivorship / liquidity bias |
| Median-swap outliers using full sample | Leakage if fit globally |
| Smooth continuous futures | Phantom trend |

> **Anti-pattern:** Quality processes that improve backtest cosmetics while destroying live realism.

---

## 4. Quality is part of provenance

Quality policy versions belong in the lineage block of research results ([data-provenance.md](02-floppydisk/data-provenance)).

---

## 5. Related

- [point-in-time-data.md](02-floppydisk/point-in-time-data)  
- [historical-data.md](02-floppydisk/historical-data)  
- [data-versioning.md](02-floppydisk/data-versioning)  
