# Options Documentation Index

**Section:** `docs/09-options/`  
**Product:** Robber Baron (two words; identifiers may use `RobberBaron`)  
**Audience:** Researchers and engineers building (or reviewing) the planned options/pricing/Greeks layer.

> **Status:** RESEARCH / PLANNED. No options engine, pricer, or Greek calculator exists in this repository yet.  
> **Brand:** Always **Robber Baron** in prose.

---

## Purpose

This section is a **textbook + lab manual** for options theory as Robber Baron intends to use it: contingent claims, volatility objects, Greeks, classical models, and exotic structures—always under uncertainty, never as trading advice.

**Pipeline hook (PLANNED):**

```text
FORECAST DISTRIBUTION → STRATEGY CANDIDATES → MONTE CARLO → RISK → SCORE
```

Options knowledge feeds payoff construction and mark-to-model analytics. It does **not** authorize “the surface said buy.”

> **IMPORTANT**
> Verification of a pricing formula or Greek identity ≠ profitability. Surviving a research checklist does not imply edge.

---

## Document Map

### Foundations

| Document | Role |
|----------|------|
| [options-overview.md](options-overview) | What options are; how Robber Baron plans to use them |
| [calls-and-puts.md](calls-and-puts) | Call/put rights and obligations |
| [payoff-functions.md](payoff-functions) | Terminal and path-dependent payoffs |
| [moneyness.md](moneyness) | ITM / ATM / OTM; log-moneyness |
| [expiration.md](expiration) | Time to expiry, calendars, settlement |

### Volatility

| Document | Role |
|----------|------|
| [implied-volatility.md](implied-volatility) | IV as inverted price |
| [volatility-surface.md](volatility-surface) | Strike × expiry surface |
| [volatility-smile.md](volatility-smile) | Smile phenomenology |
| [volatility-skew.md](volatility-skew) | Skew as asymmetry |
| [volatility.md](volatility) | Hist / realized / IV / forward / Heston / SABR / GARCH / EWMA / local / stochastic |

### Greeks

| Document | Role |
|----------|------|
| [greeks.md](greeks) | Greek taxonomy and caveats |
| [delta.md](delta) | \(\partial V/\partial S\) |
| [gamma.md](gamma) | \(\partial^2 V/\partial S^2\) |
| [theta.md](theta) | Time decay |
| [vega.md](vega) | Vol sensitivity |
| [rho.md](rho) | Rate sensitivity |
| [higher-order-greeks.md](higher-order-greeks) | Vanna, volga, charm, color, speed, zomma |

### Models & styles

| Document | Role |
|----------|------|
| [black-scholes.md](black-scholes) | BS assumptions, formula, limitations |
| [binomial-trees.md](binomial-trees) | CRR / trees, early exercise |
| [monte-carlo-options.md](monte-carlo-options) | MC for path-dependent claims |
| [american-options.md](american-options) | Early exercise rights |
| [european-options.md](european-options) | Exercise only at expiry |
| [barrier-options.md](barrier-options) | Knock-in / knock-out |
| [exotic-options.md](exotic-options) | Broader exotic zoo |
| [early-exercise.md](early-exercise) | When early exercise can be rational |

### Probability, risk objects, calibration

| Document | Role |
|----------|------|
| [risk-neutral-vs-real-world.md](risk-neutral-vs-real-world) | \(\mathbb{Q}\) vs \(\mathbb{P}\) |
| [calibration.md](calibration) | Fitting models to markets |
| [jump-risk.md](jump-risk) | Discontinuous moves |
| [fat-tails.md](fat-tails) | Excess kurtosis |
| [extreme-value-theory.md](extreme-value-theory) | Tail asymptotics |

---

## Three-Level Reading Hint

| Level | Use when you need… |
|-------|---------------------|
| **Simple** | Orientation without formalism |
| **Practical** | Lab checklists, diagrams, failure modes for research protocols |
| **Mathematical** | Precise objects, PDEs, expectations under \(\mathbb{Q}\) |

---

## Callout Conventions

| Callout | Intent |
|---------|--------|
| **IMPORTANT** | Cross-cutting truth |
| **WARNING** | Integrity / misuse hazard |
| **RESEARCH NOTE** | Methodological guidance |
| **IMPLEMENTATION NOTE** | Guidance for future code (not a claim that code exists) |
| **PLANNED** | Explicitly not built yet |

---

## Related Sections

- [../10-strategies/](10-strategies/) — strategy templates for **evaluation research**
- [../11-monte-carlo/](11-monte-carlo/) — path ensembles and uncertainty propagation
- [../12-risk/](12-risk/) — VaR, ES, stress, model risk
- [../03-market-data/options.md](03-market-data/options) — data-domain view via Floppydisk
- [../01-architecture/adr/ADR-007-monte-carlo-uncertainty-engine.md](01-architecture/adr/ADR-007-monte-carlo-uncertainty-engine)

---

*Robber Baron options docs — contingent claims under uncertainty, not a trading desk playbook.*
