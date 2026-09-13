# Commodities

> **Domain status:** RESEARCH  
> **Ingestion status:** **PLANNED** via Floppydisk  
> **Brand:** Robber Baron

---

## Purpose

Commodities span energy, metals, agriculture, and related markets — often expressed via futures, spots, and physical premia. Robber Baron’s eventual models must respect **seasonality, storage, and delivery** narratives without treating them as free text oracles.

### Three levels

| Level | Focus |
|-------|-------|
| **L1** | Stuff in the world meets term structure |
| **L2** | Spot/futures, inventories, calendars |
| **L3** | Curve storytelling vs tradable P&amp;L |

---

## 1. L1 — Intuition

Commodity prices embed convenience yield, storage, weather, geopolitics, and delivery logistics. A flat “momentum on continuous crude” study that ignores rolls and seasonality is usually studying the research series, not the market.

---

## 2. L2 — Planned data elements

| Element | Notes |
|---------|-------|
| Futures curves | Primary tradable surface for many commodities |
| Spot / index references | Often non-tradable benchmarks |
| Inventory / warehouse reports | Strong `available_at` discipline required |
| Calendar spreads | Core relative-value objects |
| Quality / location differentials | Physical basis |
| Seasonality masks | Crop/energy calendars |

```mermaid
flowchart LR
  CURVE[Futures curve PIT] --> FEAT[Slope / bend / seasonality features]
  INV[Inventory prints clocked] --> FEAT
  FEAT --> FORE[Forecast distributions PLANNED]
  FORE --> STRAT[Curve / spread strategies]
```

---

## 3. Reports and look-ahead

Inventory and crop reports are classic look-ahead traps: aligning to “week ending” instead of release timestamps.

> **Invariant (intent):** Fundamental commodity prints join on release `available_at`.

---

## 4. L3 — Pitfalls

| Pitfall | Effect |
|---------|--------|
| Continuous contract naivety | Phantom trends |
| Ignoring delivery month behavior | Gap risk into expiry |
| Mixing locations/grades | False relative value |
| Weather features without as-of | Satellite/time-travel sins |

---

## 5. Related

- [futures.md](03-market-data/futures)  
- [../02-floppydisk/point-in-time-data.md](../02-floppydisk/point-in-time-data.md)  
