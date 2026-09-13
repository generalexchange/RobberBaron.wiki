# Fixed Income

> **Domain status:** RESEARCH  
> **Ingestion status:** **PLANNED** via Floppydisk  
> **Brand:** Robber Baron

---

## Purpose

Fixed income covers bonds, bills, notes, swaps, and related rates products. Robber Baron’s eventual consumption focuses on **curves, benchmarks, and carry/roll** under point-in-time quoting conventions.

### Three levels

| Level | Focus |
|-------|-------|
| **L1** | Price, yield, and curve are different languages |
| **L2** | Instruments, benchmarks, curve inputs |
| **L3** | Convention hell and revision of marks |

---

## 1. L1 — Intuition

A bond’s “price” without convention (clean/dirty, day count, compounding) is incomplete. Rates research is often research about **curves** and **spreads to benchmarks**, not single prints.

---

## 2. L2 — Planned data elements

| Element | Notes |
|---------|-------|
| Instrument master | Coupon, maturity, calendar, seniority |
| Quotes | Price and/or yield as provided |
| Benchmark references | On-the-run / index definitions PIT |
| Curve constituent inputs | Deposit, future, swap, bond sets |
| Credit identifiers | Issuer hierarchy when in scope |
| Accrual / holiday calendars | Cashflow timing |

```mermaid
flowchart LR
  INP[PIT curve inputs] --> BLD[Curve build policy]
  BLD --> CRV[Discount / forward curves]
  CRV --> FEAT[Carry, roll, slope features]
  BOND[Bond quotes] --> SPR[Spread-to-curve features]
  CRV --> SPR
```

---

## 3. Curve build is a policy

Different interpolation and pillar choices change analytics. Robber Baron should treat curve construction config as versioned policy — ideally aligned with Floppydisk-published constituents.

---

## 4. L3 — Pitfalls

| Pitfall | Why |
|---------|-----|
| Mixing clean/dirty | Cash wrong |
| Ignoring settlement lags | Who-knows-what timing |
| Using final revised marks at original dates | Look-ahead |
| Treating illiquid quotes as continuous | Fantasy hedges |
| Index composition look-ahead | Survivorship in credit universes |

---

## 5. Related

- [futures.md](03-market-data/futures)  
- [fx.md](03-market-data/fx)  
- [../02-floppydisk/point-in-time-data.md](../02-floppydisk/point-in-time-data.md)  
