# Crypto

> **Domain status:** RESEARCH  
> **Ingestion status:** **PLANNED** via Floppydisk  
> **Brand:** Robber Baron

---

## Purpose

Crypto markets are fragmented across venues, quote currencies, and instrument types (spot, perp, dated futures, options). Robber Baron must eventually consume crypto with **venue-aware** PIT data — or explicitly declare a venue/aggregation policy.

### Three levels

| Level | Focus |
|-------|-------|
| **L1** | Many markets, one narrative ticker |
| **L2** | Venue, instrument, funding, custody caveats |
| **L3** | Survivorship, outages, and wash-like microstructure |

---

## 1. L1 — Intuition

“BTC” is not a single order book. It is a cloud of venues with different fees, downtimes, derivatives rules, and sometimes different realities during stress. Features must say **which book**.

---

## 2. L2 — Planned data elements

| Element | Notes |
|---------|-------|
| Venue + instrument id | Non-negotiable |
| Spot trades / books | When licensed |
| Perp funding rates | Clocked; mechanism-specific |
| Dated derivatives | Expiry aligned |
| Index / mark prices | Manipulation & methodology awareness |
| Status / outage flags | Halt analogues |
| Token events | Forks, redenominations — CA analogues |

```mermaid
flowchart TB
  V1[Venue A] --> POL[Aggregation / selection policy]
  V2[Venue B] --> POL
  POL --> CMS[Canonical crypto state PLANNED]
  FUND[Funding prints] --> CMS
  CMS --> FEAT[Features with venue lineage]
```

---

## 3. Universe and survivorship

Dead coins, delisted pairs, and failed venues matter. Terminal “top N by cap” universes are survivorship machines.

---

## 4. L3 — Pitfalls

| Pitfall | Effect |
|---------|--------|
| Cross-venue mid without friction | Fantasy arb |
| Ignoring funding in perp P&amp;L | Wrong strategy score |
| Using global cap tables as-of future | Look-ahead |
| 24/7 bars without session policy | Ambiguous horizons |
| Treating all stablecoins as 1.0 | Depeg risk blindness |

---

## 5. Related

- [market-microstructure.md](03-market-data/market-microstructure)  
- [futures.md](03-market-data/futures)  
- [../02-floppydisk/historical-data.md](../02-floppydisk/historical-data.md)  
