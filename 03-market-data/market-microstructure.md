# Market Microstructure

> **Domain status:** RESEARCH  
> **Ingestion status:** **PLANNED** (when Floppydisk retains L2/L3-grade data)  
> **Brand:** Robber Baron

---

## Purpose

**Market microstructure** studies how trading mechanisms turn intentions into prices: books, auctions, fees, latency, and discrete ticks. Robber Baron needs this knowledge to avoid confusing **implementation artifacts** with **forecastable edge**.

### Three levels

| Level | Focus |
|-------|-------|
| **L1** | The plumbing between signal and fill |
| **L2** | Data objects: books, auctions, markers |
| **L3** | Why microstructure alpha is fragile |

---

## 1. L1 — Intuition

A bar close is a summary of a fight in the book. Strategies that assume continuous frictionless trading will overstate what forecast distributions can harvest.

> **Callout:** Microstructure literacy is mandatory even if Robber Baron’s first models are daily.

---

## 2. L2 — Core concepts Robber Baron must know

| Concept | Relevance |
|---------|-----------|
| Tick size / lot size | Discrete payoffs & sizing |
| Bid-ask spread | Cost & mark uncertainty |
| Depth / impact sketches | Capacity |
| Auctions vs continuous | Close semantics |
| Maker/taker fees | Net edge |
| Latency & queue priority | Live vs research gap |
| Halt rules | Gap risk |

```mermaid
flowchart LR
  SIG[Research signal] --> INTENT[Order intent]
  INTENT --> MECH[Venue matching engine]
  MECH --> FILL[Fill / partial / reject]
  FILL --> REAL[Realized P&amp;L]
  SIG -.->|naive mark| FANTASY[Fantasy P&amp;L]
```

---

## 3. Planned data (conditional)

When available through Floppydisk:

- L1 trades + L2 book snapshots / updates  
- Auction imbalance indicators (venue-specific)  
- Fee schedules as reference data  
- Clock sync metadata  

Until then, Robber Baron should use conservative cost models and wide uncertainty — not pretend.

---

## 4. L3 — Pitfalls

| Pitfall | Effect |
|---------|--------|
| Mid-mark backtests | Inflated sharpes |
| Ignoring queue position | Impossible fills |
| Mixing venues’ books | Nonsensical depth |
| Overfit microstructure patterns | Decay under regime/fee change |

---

## 5. Related

- **Advanced institutional depth:** [`../29-advanced-institutional/`](29-advanced-institutional/) — Avellaneda–Stoikov, Roll spread, order-book math, ETF liquidity, multi-venue structure  
- [order-flow.md](order-flow)  
- [tick-data.md](tick-data)  
- [bars.md](bars)  
