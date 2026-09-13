# Strategies Documentation Index

**Section:** `docs/10-strategies/`  
**Product:** Robber Baron  
**Audience:** Researchers designing strategy hypotheses and evaluation protocols.

> **Status:** RESEARCH / PLANNED. No strategy engine code exists yet.  
> **Brand:** Robber Baron  
> **Critical disclaimer:** Strategies here are templates for **evaluation research**, not recommendations. Verification ≠ profitability.

---

## Purpose

This section defines how Robber Baron intends to turn **forecast distributions** into **candidate structures**, push them through **Monte Carlo**, and **score risk**—without collapsing ML into buy/sell oracles.

**Canonical flow (PLANNED):**

```text
ML → forecast distribution → strategy candidates → Monte Carlo → risk → score
```

**Not allowed as architecture:**

```text
model → buy/sell
```

See [ml-to-strategy-selection.md](ml-to-strategy-selection) and [ADR-008](01-architecture/adr/ADR-008-ml-as-forecast-not-trade-oracle).

---

## Document Map

### Engines & selection

| Document | Role |
|----------|------|
| [strategy-engine.md](strategy-engine) | Generic Strategy schema (conceptual) |
| [ml-to-strategy-selection.md](ml-to-strategy-selection) | Critical ML→…→score pipeline |
| [forecast-distributions.md](forecast-distributions) | Forecast objects as inputs |
| [strategy-selection-engine.md](strategy-selection-engine) | Candidate generation & filters |
| [objective-functions.md](objective-functions) | ILLUSTRATIVE weighted scores |

### Structures (evaluation templates)

| Document | Structure |
|----------|-----------|
| [covered-call.md](covered-call) | Long stock + short call |
| [cash-secured-put.md](cash-secured-put) | Short put + cash |
| [long-call.md](long-call) | Long call |
| [long-put.md](long-put) | Long put |
| [protective-put.md](protective-put) | Long stock + long put |
| [vertical-spreads.md](vertical-spreads) | Debit/credit verticals |
| [calendar-spreads.md](calendar-spreads) | Same strike, different expiries |
| [diagonal-spreads.md](diagonal-spreads) | Different strike & expiry |
| [iron-condor.md](iron-condor) | Short + long OTM call/put wings |
| [iron-butterfly.md](iron-butterfly) | Short ATM straddle + wings |
| [butterfly.md](butterfly) | Winged same-expiry fly |
| [straddle.md](straddle) | Call + put same \(K\) |
| [strangle.md](strangle) | OTM call + OTM put |
| [collars.md](collars) | Stock + put + call |
| [synthetic-positions.md](synthetic-positions) | Synthetics via put–call |
| [multi-leg-strategies.md](multi-leg-strategies) | Composition & constraints |

---

## Strategy page contract

Each structure page covers: structure, payoff, max profit/loss, breakeven, Greeks, vol/theta exposure, typical use (descriptive), failure modes, liquidity, assignment, transaction costs, and **how Robber Baron might evaluate (PLANNED)**. Never claims of profitability.

---

## Related

- [../09-options/](09-options/)  
- [../11-monte-carlo/](11-monte-carlo/)  
- [../12-risk/](12-risk/)  

---

*Robber Baron strategies — hypotheses under uncertainty, not trade tips.*
