# Execution Model

> **Status:** RESEARCH / PLANNED. Implementation status: **PLANNED**.  
> **Brand:** Robber Baron  
> **Companions:** [`execution-assumptions.md`](14-backtesting/execution-assumptions), [`slippage.md`](14-backtesting/slippage), [`liquidity.md`](14-backtesting/liquidity), [`event-driven-backtesting.md`](14-backtesting/event-driven-backtesting)

---

## Simple View

An **execution model** is the software (or mathematical) component that turns portfolio intents into simulated fills and costs under a named assumption set. It is the bridge between “I want this position” and “here is what the ledger did.”

> **IMPORTANT**
> Robber Baron is not a broker. The execution model is for **research evaluation**, not order routing to live markets. See [`../26-policies/brokerage-boundary.md`](../26-policies/brokerage-boundary.md).

---

## Practical View

### Responsibilities (PLANNED)

1. Accept intents with timestamps and constraints.  
2. Apply latency and session calendars.  
3. Produce fills (qty, price, fees) or rejects.  
4. Emit cost breakdowns.  
5. Expose diagnostics (participation, wait time, shortfall).  
6. Remain deterministic given seeds and inputs.

### Model tiers (conceptual)

| Tier | Fidelity | Typical use |
|------|----------|-------------|
| A — Accounting | Next-bar open, fixed bps | Screening |
| B — Spread-aware | Cross spread + schedule | Standard research |
| C — Impact-aware | Participation / ADV | Capacity studies |
| D — Microstructure | Queue / LOB approx | Specialist research |

Claims must not exceed the tier used.

```mermaid
flowchart LR
  Intent[Order intent] --> Lat[Latency]
  Lat --> Liq[Liquidity check]
  Liq -->|ok| Fill[Fill engine]
  Liq -->|fail| Rej[Reject / partial]
  Fill --> Cost[Cost ledger]
  Rej --> Cost
  Cost --> Port[Portfolio state]
```

> **WARNING**
> Do not mix Tier A fills with Tier D claim language.

---

## Mathematical View

Intent \(u_t\), market state \(S_t\), liquidity \(L_t\), noise \(\xi_t\):

\[
\big(q_t^{\mathrm{fill}},\, p_t^{\mathrm{fill}},\, \rho_t\big) = F_\theta(u_t, S_t, L_t, \xi_t),
\]

where \(\rho_t\) is reject/partial metadata and \(\theta\) are calibrated or assumed parameters. Shortfall relative to arrival price \(p^{\mathrm{arr}}_t\):

\[
\mathrm{IS}_t = \mathrm{side}_t \cdot (p_t^{\mathrm{fill}} - p^{\mathrm{arr}}_t) \cdot q_t^{\mathrm{fill}}.
\]

Robber Baron will version \(\theta\) and forbid silent mutation mid-search.

---

## Robber Baron use case (PLANNED)

**Intent:** Pluggable execution models shared by backtests and by Monte Carlo pathwise P&L when strategies need fill friction in simulated futures.

**Implementation status:** **PLANNED**.

---

## Related pages

- [`transaction-costs.md`](14-backtesting/transaction-costs)  
- [`../11-monte-carlo/ml-monte-carlo.md`](../11-monte-carlo/ml-monte-carlo.md)  
- [`../17-strategy-marketplace/signal-consumption.md`](../17-strategy-marketplace/signal-consumption.md)  

---

*Intents are wishes; fills are physics—model the physics.*
