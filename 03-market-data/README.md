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
| [equities.md](03-market-data/equities) | Shares, sessions, universes |
| [options.md](03-market-data/options) | Chains, quotes, strategy hooks |
| [futures.md](03-market-data/futures) | Term structure, rolls |
| [fixed-income.md](03-market-data/fixed-income) | Bonds, curves, conventions |
| [fx.md](03-market-data/fx) | Pairs, forwards, fixings |
| [commodities.md](03-market-data/commodities) | Curves, seasonality, inventories |
| [crypto.md](03-market-data/crypto) | Venue fragmentation, perps |

## Market structure & representations

| Document | Focus |
|----------|-------|
| [market-microstructure.md](03-market-data/market-microstructure) | Books, fees, auctions, impact |
| [order-flow.md](03-market-data/order-flow) | Flow features and interpretation hazards |
| [tick-data.md](03-market-data/tick-data) | Fine-grained trades/quotes |
| [bars.md](03-market-data/bars) | Aggregation policies |
| [corporate-actions.md](03-market-data/corporate-actions) | Splits, dividends, M&amp;A clocks |

---

## Upstream contracts

These domains only become trustworthy under Floppydisk PIT, provenance, quality, and versioning:

- [../02-floppydisk/point-in-time-data.md](../02-floppydisk/point-in-time-data.md)  
- [../02-floppydisk/data-layer.md](../02-floppydisk/data-layer.md)  
- [../01-architecture/architecture.md](../01-architecture/architecture.md)  

---

## Reminder

Robber Baron transforms curated market knowledge into **forecast distributions, strategies, risk, and scored research results**. Domain pages describe what must be *understood and eventually ingested* — not what is already shipping.

---

*Know the market’s grammar before claiming to speak its future.*
