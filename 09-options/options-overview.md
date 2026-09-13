# Options Overview

> **Status:** RESEARCH / PLANNED  
> **Brand:** Robber Baron  
> **Engine code:** None yet. This page defines vocabulary and intended use.

---

## Simple View

An **option** is a contract that gives the holder a **right**, not an obligation (unless written), whose value depends on an underlying asset \(S\) and on time. Calls and puts are the elementary building blocks; almost every multi-leg structure is a linear combination of these rights plus cash.

Robber Baron cares about options because:

1. Forecasts are **distributions**; options turn distributional views into **nonlinear payoffs**.
2. Monte Carlo can evaluate those payoffs path-by-path without pretending the world is Black–Scholes.
3. Greeks and surfaces are **diagnostic instruments**, not oracles.

> **IMPORTANT**
> Options documentation in this tree supports **evaluation research**. Nothing here is a recommendation to buy, sell, or hold any contract.

---

## Practical View

### What Robber Baron plans to do with options

| Activity | Status | Role |
|----------|--------|------|
| Ingest chains / quotes via Floppydisk | PLANNED / EXTERNAL data | Know what was tradable at \(t\) |
| Price under stated models | PLANNED | Mark-to-model, not “true value” |
| Compute Greeks under stated models | PLANNED | Sensitivity diagnostics |
| Map forecast distributions → strategy candidates | PLANNED | See [../10-strategies/](../10-strategies/) |
| Monte Carlo strategy P&amp;L ensembles | PLANNED | Uncertainty propagation |
| Risk summaries on option books | PLANNED | See [../12-risk/](../12-risk/) |

```mermaid
flowchart TB
  subgraph inputs [Inputs PLANNED]
    F[Forecast distribution]
    C[PIT option chain]
    V[Vol surface optional]
  end
  subgraph middle [Robber Baron PLANNED]
    SB[Strategy candidates]
    MC[Monte Carlo]
    R[Risk + score]
  end
  F --> SB
  C --> SB
  V -.-> SB
  SB --> MC --> R
```

### Lab checklist — before trusting any options number

1. **Contract identity** fixed: root, strike, expiry, put/call, style, multiplier, deliverable.  
2. **Measure stated:** risk-neutral pricing vs real-world simulation for strategy P&amp;L (see [risk-neutral-vs-real-world.md](09-options/risk-neutral-vs-real-world)).  
3. **Costs and liquidity** not assumed away.  
4. **Early exercise / barriers / dividends** consistent with the claim type.  
5. **No fabricated Sharpe or live P&amp;L** presented as evidence that code does not yet produce.

> **WARNING**
> Mid prices on wide markets are not executable. Using mids as “the” price in research without disclosure invents liquidity.

---

## Mathematical View

### Contingent claim

A European-style claim with payoff \(g(S_T)\) has (under standard no-arbitrage assumptions, numeraire \(B\), risk-neutral measure \(\mathbb{Q}\)):

\[
V_t = B_t\,\mathbb{E}^{\mathbb{Q}}\!\left[\frac{g(S_T)}{B_T}\,\Big|\,\mathcal{F}_t\right].
\]

For American claims, replace the fixed exercise time with an optimal stopping problem:

\[
V_t = \operatorname*{ess\,sup}_{\tau\in\mathcal{T}_{[t,T]}} B_t\,\mathbb{E}^{\mathbb{Q}}\!\left[\frac{g(S_\tau)}{B_\tau}\,\Big|\,\mathcal{F}_t\right].
\]

### Path-dependent claims

Many exotics depend on the path \(S_{[0,T]}\):

\[
V_t = B_t\,\mathbb{E}^{\mathbb{Q}}\!\left[\frac{g\!\left(S_{[0,T]}\right)}{B_T}\,\Big|\,\mathcal{F}_t\right].
\]

Monte Carlo estimates such expectations by sampling paths (see [monte-carlo-options.md](09-options/monte-carlo-options) and [../11-monte-carlo/](../11-monte-carlo/)).

### Robber Baron research functional (conceptual)

Given a strategy \(\pi\) and a predictive (real-world) object \(\hat{F}\), Robber Baron plans to study functionals of simulated P&amp;L:

\[
J(\pi;\hat{F}) = \Phi\!\left(\{\Pi(\omega^{(k)};\pi)\}_{k=1}^{K}\right),
\]

where \(\Phi\) may be expected shortfall, drawdown statistics, constraint violation rates, etc. **\(J\) is a research score under assumptions, not a promise of profit.**

> **RESEARCH NOTE**
> Pricing under \(\mathbb{Q}\) and evaluating strategy outcomes under \(\mathbb{P}\) (or under a forecast measure) are different jobs. Confusing them produces coherent-looking nonsense.

---

## Related

- [calls-and-puts.md](09-options/calls-and-puts)  
- [payoff-functions.md](09-options/payoff-functions)  
- [black-scholes.md](09-options/black-scholes)  
- [../10-strategies/ml-to-strategy-selection.md](../10-strategies/ml-to-strategy-selection.md)  
