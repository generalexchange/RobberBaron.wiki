# Options

> **Domain status:** RESEARCH  
> **Ingestion status:** **PLANNED** via Floppydisk  
> **Brand:** Robber Baron

---

## Purpose

Options are contingent claims. They are central to Robber Baron’s **options/strategy** layer: mapping forecast distributions into defined-risk (or intentional undefined-risk) structures, then stress-testing them with Monte Carlo.

### Three levels

| Level | Focus |
|-------|-------|
| **L1** | Options as tradable views on distributions |
| **L2** | Chain, quote, and contract data requirements |
| **L3** | Greek illusions, stale mids, corporate-action deliverables |

---

## 1. L1 — Intuition

An option is a nonlinear bet on an underlyer’s future. Robber Baron does not need options data to *imagine* a payoff — but it needs options data to know **what was tradable**, at **what prices**, with **what specs**, at time \(t\).

> **Concept:** Implied vol surfaces are compressed market opinions. They are inputs and benchmarks — not oracles Robber Baron must obey blindly.

---

## 2. L2 — Planned data elements

| Element | Notes |
|---------|-------|
| Contract identity | Root, strike, expiry, put/call, exercise style, multiplier |
| Underlyer linkage | Equity, ETF, future, etc. |
| Chain snapshots | PIT strikes listed as-of \(t\) |
| Quotes / trades | Bid/ask/last, sizes, timestamps |
| Open interest / volume | Liquidity sketches |
| Settlement / exercise fields | Style-dependent |
| Corporate-action adjustments | Deliverable changes |

```mermaid
flowchart LR
  U[Underlyer forecast distribution] --> SB[Strategy builder PLANNED]
  CH[PIT option chain] --> SB
  SB --> PAY[Payoff Π]
  PAY --> MC[Monte Carlo]
  SURF[IV surface optional] -.-> SB
```

---

## 3. Pricing vs forecasting

Robber Baron may use standard pricing tools for **mark-to-model** and Greeks under stated assumptions. That is distinct from **forecasting** the underlyer distribution. Mixing “IV said so” with “model predicted so” without disclosure muddies validation.

---

## 4. L3 — Pitfalls

| Pitfall | Why |
|---------|-----|
| Mid-price fantasy | Wide markets; mid untradeable |
| American early exercise ignored | Equity puts/calls nuances |
| Pin risk / settlement mismatch | Especially into expiration |
| Surface interpolation leakage | Using future strikes/params |
| CA-unaware chains | Wrong payoff after splits/M&A |
| Discrete dividend timing wrong | European equity options |

---

## 5. Strategy layer hook

Options structures (verticals, calendars, risk reversals, butterflies, hedges) are **templates + search under constraints**, fed by forecast distributions ([../01-architecture/computation-flow.md](../01-architecture/computation-flow.md)).

---

## 6. Related

- [equities.md](03-market-data/equities)  
- [corporate-actions.md](03-market-data/corporate-actions)  
- [market-microstructure.md](03-market-data/market-microstructure)  
