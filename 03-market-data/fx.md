# FX (Foreign Exchange)

> **Domain status:** RESEARCH  
> **Ingestion status:** **PLANNED** via Floppydisk  
> **Brand:** Robber Baron

---

## Purpose

FX is the market for currencies and crosses. It is global, multi-session, and convention-rich (pairs, pips, value dates). Robber Baron must eventually consume FX with explicit pair orientation and session clocks.

### Three levels

| Level | Focus |
|-------|-------|
| **L1** | Rates of exchange as relative prices |
| **L2** | Spots, forwards, fixes, calendars |
| **L3** | Fixing games and inverted pair bugs |

---

## 1. L1 — Intuition

Every FX quote is a ratio with an orientation (`EURUSD` vs `USDEUR`). Features that invert inconsistently invent volatility. “The dollar” is a story; tradable objects are pairs and baskets.

---

## 2. L2 — Planned data elements

| Element | Notes |
|---------|-------|
| Spot quotes | Bid/ask, venue aggregation policy |
| Forwards / swaps | Points, PIPs, tenors |
| Fixings | Which fix, publication time = `available_at` |
| Currency calendars | Value date / holiday |
| Cross construction policy | When synthetic crosses used |

```mermaid
flowchart TB
  SPOT[Spot PIT] --> CMS[Canonical FX state]
  FWD[Forward points] --> CMS
  FIX[Fixings clocked] --> CMS
  CMS --> FEAT[Carry, momentum, cross-sectional FX features]
```

---

## 3. Sessions

FX trades nearly 24/5. Bar boundaries are policy. Weekend gaps and Monday opens need explicit handling.

---

## 4. L3 — Pitfalls

| Pitfall | Effect |
|---------|--------|
| Wrong pair inversion | Sign errors in returns |
| Using WM/other fixes before publication | Look-ahead |
| Ignoring value dates | Cashflow timing wrong |
| Synthetic cross without spread model | Understated costs |
| Treating OTC quotes as exchange-like | Liquidity fiction |

---

## 5. Related

- [futures.md](03-market-data/futures)  
- [fixed-income.md](03-market-data/fixed-income)  
- [bars.md](03-market-data/bars)  
