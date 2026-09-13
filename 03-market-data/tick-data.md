# Tick Data

> **Domain status:** RESEARCH  
> **Ingestion status:** **PLANNED** via Floppydisk when licensed and retained  
> **Brand:** Robber Baron

---

## Purpose

**Tick data** is the fine-grained record of trades and/or quote updates. It is the raw material for microstructure research, accurate bar construction, and realistic simulation of path-dependent payoffs.

### Three levels

| Level | Focus |
|-------|-------|
| **L1** | The market’s nervous system log |
| **L2** | Trade vs quote ticks, clocks, storage |
| **L3** | Clock skew, bad ticks, sampling bias |

---

## 1. L1 — Intuition

Daily bars hide wars. Tick data reveals them — and also reveals vendor errors at terrifying resolution.

---

## 2. L2 — Planned distinctions

| Stream | Contains |
|--------|----------|
| Trade ticks | Price, size, time, conditions, venue |
| Quote ticks | Bid/ask updates, sizes |
| Book events | Depth changes (heavier) |

### Clocks

Exchange timestamps, vendor receive times, and local ingest times can disagree. Robber Baron research must declare which clock defines `as_of` and how `available_at` is bounded (often conservatively by receive time).

```mermaid
flowchart LR
  EX[Exchange event time] --> VENDOR[Vendor timestamp]
  VENDOR --> FD[Floppydisk available_at bound]
  FD --> RB[Robber Baron feature time PLANNED]
```

---

## 3. Quality at tick scale

- Spike filters vs true jumps (news)  
- Condition codes (odd lot, average price, bunched)  
- Crossed/locked markets  
- Duplicate messages  

Quality flags should survive into aggregates ([../02-floppydisk/data-quality.md](../02-floppydisk/data-quality.md)).

---

## 4. L3 — Pitfalls

| Pitfall | Effect |
|---------|--------|
| Building bars with future ticks | Look-ahead |
| Ignoring trade conditions | Biased VWAP |
| Assuming uniform tick arrival | Sampling artifacts |
| Backtesting stop orders on trade prints only | Optimistic paths |

---

## 5. Related

- [bars.md](03-market-data/bars)  
- [market-microstructure.md](03-market-data/market-microstructure)  
- [order-flow.md](03-market-data/order-flow)  
