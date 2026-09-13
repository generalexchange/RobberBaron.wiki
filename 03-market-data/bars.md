# Bars

> **Domain status:** RESEARCH / CONCEPT  
> **Ingestion / construction status:** **PLANNED** (Floppydisk may publish bars; Robber Baron may derive under policy)  
> **Brand:** Robber Baron

---

## Purpose

**Bars** compress ticks into regular (or event-based) summaries: OHLCV and friends. Most Robber Baron features will start from bars; therefore bar semantics are part of the scientific object, not a preamble.

### Three levels

| Level | Focus |
|-------|-------|
| **L1** | Compression is a choice |
| **L2** | Time, tick, volume, dollar bars; session rules |
| **L3** | Label alignment and look-ahead at boundaries |

---

## 1. L1 — Intuition

A 1-minute bar is a story with four plot points (OHLC) and a crowd size (V). Change the chapter breaks (session, timezone, auction inclusion) and you change the novel.

---

## 2. L2 — Bar families

| Family | Defined by | Use |
|--------|------------|-----|
| Time bars | Clock intervals | Ubiquitous; session-sensitive |
| Tick bars | N trades | Activity normalization |
| Volume bars | Volume threshold | Size normalization |
| Dollar bars | Notional threshold | Rough inflation/price normalization |

### Required metadata (intent)

- Instrument id  
- Interval / rule version  
- Timezone + session calendar  
- Whether auction prints included  
- Price allocation rules (trade vs quote)  
- Missing bar policy  

```mermaid
flowchart TB
  TICKS[Ticks PIT] --> AGG[Aggregation policy_version]
  AGG --> BARS[Bars]
  BARS --> FEAT[Feature engine]
  BARS --> LAB[Label construction with embargo]
```

---

## 3. Boundaries and labels

If a label uses returns from `t` to `t+h`, features at `t` must not include information from the bar that ends after decision availability. Close-to-close vs open-to-close choices must be explicit.

> **Invariant (intent):** Bar end time and decision `available_at` are not casually interchangeable.

---

## 4. L3 — Pitfalls

| Pitfall | Effect |
|---------|--------|
| Mixing adjusted and raw in one panel | Broken returns |
| Forward-filling empty bars | Fake calm |
| UTC vs exchange local silently | Session misalignment |
| Using partial live bars as completed | Leakage / optimism |

---

## 5. Related

- [tick-data.md](03-market-data/tick-data)  
- [equities.md](03-market-data/equities)  
- [../02-floppydisk/canonical-market-state.md](../02-floppydisk/canonical-market-state.md)  
