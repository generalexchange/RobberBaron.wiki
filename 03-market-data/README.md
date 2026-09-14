# Market Data Domain Index

> Domain knowledge **Robber Baron** must eventually consume through **Floppydisk**.  
> Ingestion of each asset class: **RESEARCH** / **PLANNED** — not claimed as implemented in this repository.

---

## How to read these pages

Each page is a textbook primer with three levels:

1. **L1 Intuition** — what the domain *is*  
2. **L2 Mechanics** — data elements and planned consumption  
3. **L3 Implications** — pitfalls, leakage, and false alpha  

Status badges on each page mark knowledge vs ingestion readiness.

---

## Asset classes & instruments

| Document | Focus |
|----------|-------|
| [equities.md](equities) | Shares, sessions, universes |
| [options.md](options) | Chains, quotes, strategy hooks |
| [futures.md](futures) | Term structure, rolls |
| [fixed-income.md](fixed-income) | Bonds, curves, conventions |
| [fx.md](fx) | Pairs, forwards, fixings |
| [commodities.md](commodities) | Curves, seasonality, inventories |
| [crypto.md](crypto) | Venue fragmentation, perps |

## Market structure & representations

| Document | Focus |
|----------|-------|
| [market-microstructure.md](market-microstructure) | Books, fees, auctions, impact |
| [hasbrouck-microstructure.md](hasbrouck-microstructure) | Hasbrouck VAR, information share, price discovery |
| [order-flow.md](order-flow) | Flow features and interpretation hazards |
| [tick-data.md](tick-data) | Fine-grained trades/quotes |
| [bars.md](bars) | Aggregation policies |
| [corporate-actions.md](corporate-actions) | Splits, dividends, M&amp;A clocks |

---

## Upstream contracts

These domains only become trustworthy under Floppydisk PIT, provenance, quality, and versioning:

- [../02-floppydisk/point-in-time-data.md](02-floppydisk/point-in-time-data)  
- [../02-floppydisk/data-layer.md](02-floppydisk/data-layer)  
- [../01-architecture/architecture.md](01-architecture/architecture)  

---

## Reminder

Robber Baron transforms curated market knowledge into **forecast distributions, strategies, risk, and scored research results**. Domain pages describe what must be *understood and eventually ingested* — not what is already shipping.

---

*Know the market’s grammar before claiming to speak its future.*
