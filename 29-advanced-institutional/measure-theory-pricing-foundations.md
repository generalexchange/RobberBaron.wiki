# Measure Theory and Pricing Foundations

> **Status:** CONCEPTUAL / PLANNED  
> **Brand:** Robber Baron  
> **Cross-links:** [`../09-options/black-scholes.md`](09-options/black-scholes), [`../09-options/risk-neutral-vs-real-world.md`](09-options/risk-neutral-vs-real-world), [`../04-statistics/probability.md`](04-statistics/probability)

---

## Executive Summary

Derivative pricing rests on **no-arbitrage**, **equivalent martingale measures**, and **change of measure** techniques. The **physical measure** $\mathbb{P}$ describes real-world frequencies; the **risk-neutral measure** $\mathbb{Q}$ prices traded payoffs. **Completeness** determines whether every contingent claim is replicable.

> **CONCEPTUAL**  
> Risk-neutral pricing is a **calculation device** under no-arbitrage — not a claim that investors are risk-neutral.

---

## Physical vs Risk-Neutral Measure

Under $\mathbb{P}$ (real world):

$$
\frac{dS_t}{S_t} = \mu \, dt + \sigma \, dW_t^{\mathbb{P}}
$$

Under $\mathbb{Q}$ (risk-neutral):

$$
\frac{dS_t}{S_t} = r \, dt + \sigma \, dW_t^{\mathbb{Q}}
$$

Drift $\mu$ replaced by risk-free rate $r$ for **pricing** — expected return under $\mathbb{P}$ is irrelevant to arbitrage-free price (in complete markets).

```mermaid
flowchart LR
  P[Physical measure P] --> REAL[Real-world simulation forecasting]
  Q[Risk-neutral measure Q] --> PRICE[Derivative pricing]
  NA[No arbitrage] --> Q
  REP[Replication] --> Q
```

---

## Martingale Pricing

Discounted asset price $e^{-rt} S_t$ is a $\mathbb{Q}$-martingale (no dividends):

$$
S_0 = e^{-rT} \, \mathbb{E}^{\mathbb{Q}}[S_T]
```

General payoff:

$$
V_0 = e^{-rT} \, \mathbb{E}^{\mathbb{Q}}[\Phi(S_T)]
$$

---

## Girsanov Theorem (Intuition)

Change of measure reweights sample paths so that discounted prices are martingales. For Brownian motion:

$$
\frac{d\mathbb{Q}}{d\mathbb{P}}\Big|_T = \exp\left( -\int_0^T \theta_s \, dW_s^{\mathbb{P}} - \frac{1}{2}\int_0^T \theta_s^2 \, ds \right)
$$

where $\theta$ is the **market price of risk** (Sharpe ratio in simple diffusion).

**Assumptions:** Novikov condition; no arbitrage; filtration compatibility.

---

## Change of Numeraire

Price relative to another traded asset (numeraire) simplifies multi-asset pricing:

$$
\frac{V_t}{N_t} \text{ is martingale under measure } \mathbb{Q}^N
$$

Examples: money-market account, forward measure for caplets.

---

## Completeness vs Incompleteness

| Market | Property |
|--------|----------|
| **Complete** (BSM) | Every claim replicable by traded assets |
| **Incomplete** (stochastic vol, jumps) | Infinitely many $\mathbb{Q}$ consistent with vanillas |

Incomplete markets → **model risk** in choosing $\mathbb{Q}$ (calibration pins some degrees of freedom).

---

## No-Arbitrage vs Real-World Expectations

- **Pricing:** use $\mathbb{Q}$, replication, or equivalent martingale
- **Risk management / simulation:** often use $\mathbb{P}$ or real-world calibrated processes
- **Confusing the two** is a common implementation bug

---

## Failure Modes

- Applying $\mathbb{Q}$ drift for **forecasting** returns
- Ignoring incompleteness in exotic hedging
- Measure change with **jumps** — more complex than Girsanov alone
- Discrete time breaks continuous replication

---

## Robber Baron Integration (PLANNED)

- Explicit $\mathbb{P}$ vs $\mathbb{Q}$ tags on Monte Carlo runs
- Documentation in L6 Monte Carlo configs
- Cross-check: [`../11-monte-carlo/`](11-monte-carlo/)

---

## References

- Shreve — Stochastic Calculus for Finance II
- Harrison & Kreps — martingale pricing
- Baxter & Rennie — accessible introduction
