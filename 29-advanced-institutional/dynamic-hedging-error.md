# Dynamic Hedging Error

> **Status:** CONCEPTUAL / PLANNED  
> **Brand:** Robber Baron  
> **Cross-links:** [`../09-options/greeks.md`](09-options/greeks), [`../09-options/black-scholes.md`](09-options/black-scholes), [`variance-volatility-swaps.md`](variance-volatility-swaps)

---

## Executive Summary

**Delta hedging** in continuous time eliminates risk under Black-Scholes assumptions. In practice, **discrete rehedging**, **transaction costs**, **jumps**, and **volatility misspecification** create **hedging error** — a random P&L component. **Gamma scalping** describes trading realized vs implied volatility exposure; it does **not** guarantee profit.

> **CONCEPTUAL**  
> Hedging reduces risk; it does not create a free lunch when frictions exist.

---

## Discrete Rehedging

True delta $\Delta_t$ changes continuously; practitioner hedges at intervals $\delta t$:

$$
\Pi_{t+\delta t} - \Pi_t \approx \Theta \,\delta t + \frac{1}{2} \Gamma S^2 \sigma_{\text{real}}^2 \,\delta t - \frac{1}{2} \Gamma S^2 \sigma_{\text{imp}}^2 \,\delta t + \text{transaction costs}
$$

(schematic; exact decomposition model-dependent)

**Gamma** amplifies P&L from realized vs implied vol difference over each step.

```mermaid
flowchart LR
  OPT[Option position] --> DELTA[Compute delta]
  DELTA --> HEDGE[Hedge with underlying]
  HEDGE --> WAIT[Wait delta t]
  WAIT --> REH[Rehedge]
  REH --> PNL[Hedging P and L]
  COST[Transaction costs] --> PNL
  JUMP[Jumps gaps] --> PNL
```

---

## Gamma Scalping (Without Guaranteed Profit Framing)

Long gamma (long options, delta-hedged):

- Large **realized** moves → positive gamma P&L contribution (before costs)
- Small realized moves → **theta decay** dominates

**Interpretation:** the hedger is **long realized volatility** vs the implied vol paid — not "printing money":

$$
\mathbb{E}[\text{P\&L}] \neq \text{positive} \quad \text{under frictions and risk premia}
$$

Volatility **risk premium** often makes implied vol > realized vol on average for index options — working **against** naive long-gamma scalpers.

---

## Transaction Costs (Leland Intuition)

Effective volatility adjustment under proportional cost $c$:

$$
\sigma_{\text{eff}}^2 \approx \sigma^2 \left(1 + \text{sign}(\Gamma)\,\frac{c}{\sigma\sqrt{\delta t}}\right)
$$

Widen hedge bands when costs high; accept residual delta risk.

---

## Jumps and Gap Risk

Merton jump-diffusion ([`../27-institutional-quant/merton-jump-diffusion.md`](27-institutional-quant/merton-jump-diffusion)):

- Delta hedge fails across jumps
- **Gap risk** for overnight/weekend
- Stop-loss on hedge book creates **path dependence**

---

## Volatility Misspecification

Hedging with wrong $\sigma_{\text{imp}}$:

- Local vol vs stochastic vol ([`../27-institutional-quant/heston-model.md`](27-institutional-quant/heston-model))
- Skew dynamics — delta of smile matters (vanna, volga)

---

## Delta-Hedged P&L Decomposition (Schematic)

Over $[0,T]$:

$$
\text{P\&L} \approx \underbrace{\int \Theta \, dt}_{\text{time decay}} + \underbrace{\frac{1}{2}\int \Gamma S^2 ( \sigma_{\text{real}}^2 - \sigma_{\text{hedge}}^2 ) dt}_{\text{vol mismatch}} + \underbrace{\text{Vega} \cdot \Delta\sigma}_{\text{vol level change}} - \text{costs}
$$

Signs depend on position (long/short options).

---

## Failure Modes

- Assuming continuous rehedging in backtests
- Ignoring borrow on short stock hedge
- Dividend/discrete cash flow on underlyings
- Liquidity during stress — hedge slippage

---

## Robber Baron Integration (PLANNED)

- L6 Monte Carlo: simulate hedging paths with discrete $\delta t$
- L14 Backtesting: separate option mark from hedge simulation
- Report distribution of hedging error, not mean only

---

## References

- Hull — Options, Futures, and Other Derivatives
- Leland (1985) — transaction costs
- Carr & Madan — hedging under jumps
