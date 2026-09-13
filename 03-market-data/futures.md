# Futures

> **Domain status:** RESEARCH  
> **Ingestion status:** **PLANNED** via Floppydisk  
> **Brand:** Robber Baron

---

## Purpose

Futures are standardized forward commitments on underlyers (indices, rates, commodities, FX, etc.). Term structure and **roll mechanics** dominate honest historical analysis.

### Three levels

| Level | Focus |
|-------|-------|
| **L1** | Contracts along a curve, not a single immortal price |
| **L2** | Contract specs, term structure, roll metadata |
| **L3** | Continuous-series myths |

---

## 1. L1 — Intuition

There is no eternal “the crude oil price” in futures land — there is a **stack of expiries**. Strategies live on spreads, rolls, and curve shape as much as on outright direction.

---

## 2. L2 — Planned data elements

| Element | Why |
|---------|-----|
| Contract specs | Multiplier, tick, last trade / delivery rules |
| Expiry / delivery calendar | Schedule risk |
| Term structure snapshots | Curve features |
| Open interest by expiry | Roll pressure sketches |
| Settlement prices | Official marks |
| Roll policy metadata | Research continuity |

```mermaid
flowchart TB
  C1[Front] --> CURVE[Term structure snapshot]
  C2[Second]
  C3[Back]
  C2 --> CURVE
  C3 --> CURVE
  CURVE --> FEAT[Curve features PLANNED]
  ROLL[Roll policy version] --> CONT[Continuous series optional]
  CONT --> FEAT
```

---

## 3. Continuous contracts

Back-adjusted or ratio-adjusted continuous series are **research inventions**. They are useful and dangerous.

> **Invariant (intent):** Any continuous series used in Robber Baron cites `roll_policy_version` and must be reconstructible from individual contracts.

---

## 4. L3 — Pitfalls

| Pitfall | Effect |
|---------|--------|
| Ignoring roll returns | Confuses spot-like charts with futures P&amp;L |
| Mixing settlement and last trade casually | Marks disagree |
| Delivery month idiosyncrasies | Physical vs cash settled risks |
| Curve interpolation across missing expiries | Fake smoothness |

---

## 5. Related

- [commodities.md](03-market-data/commodities)  
- [fixed-income.md](03-market-data/fixed-income)  
- [fx.md](03-market-data/fx)  
- [bars.md](03-market-data/bars)  
