# Foundational Papers

> **Status:** RESEARCH survey  
> **As of:** documentation pass 2026-09

---

## Asset pricing & portfolios

| Citation | Quality | One-line summary |
|----------|---------|------------------|
| Markowitz (1952), “Portfolio Selection” | PRIMARY / PEER-REVIEWED | Mean-variance diversification formalized |
| Sharpe (1964), CAPM paper | PRIMARY / PEER-REVIEWED | Equilibrium expected return–beta relation |
| Fama & French (1993), “Common Risk Factors…” | PRIMARY / PEER-REVIEWED | Multi-factor empirical risk premia |
| Black & Litterman (1992), “Global Portfolio Optimization” | PRACTITIONER / PEER-REVIEWED variants | Bayesian blending of views with equilibrium |

---

## Options & contingent claims

| Citation | Quality | One-line summary |
|----------|---------|------------------|
| Black & Scholes (1973), “The Pricing of Options and Corporate Liabilities” | PRIMARY | Closed-form European pricing under GBM + hedge argument |
| Merton (1973), “Theory of Rational Option Pricing” | PRIMARY | Continuous-time contingent claims; dividends/extensions |
| Cox, Ross & Rubinstein (1979), “Option Pricing: A Simplified Approach” | PRIMARY | Binomial lattice; pedagogical + numerical bridge |
| Merton (1976), jump-diffusion option pricing | PRIMARY | Jumps break continuous-hedge idealizations |
| Heston (1993), “A Closed-Form Solution for Options with Stochastic Volatility” | PRIMARY | Square-root SV with characteristic function pricing |
| Hagan, Kumar, Lesniewski, Woodward (2002), SABR | PRIMARY / PRACTITIONER-heavy | Stochastic-alpha-beta-rho smile model |
| Longstaff & Schwartz (2001), “Valuing American Options by Simulation” | PRIMARY | Least-squares MC for early exercise |

---

## Term structure

| Citation | Quality | One-line summary |
|----------|---------|------------------|
| Vasicek (1977), “An Equilibrium Characterization of the Term Structure” | PRIMARY | Mean-reverting short rate Gaussian model |
| Heath, Jarrow, Morton (1992), HJM framework | PRIMARY | Forward-rate dynamics under no-arbitrage |

---

## Volatility time series

| Citation | Quality | One-line summary |
|----------|---------|------------------|
| Engle (1982), ARCH | PRIMARY | Conditional heteroskedasticity |
| Bollerslev (1986), GARCH | PRIMARY | Persistent vol clustering model family |

---

## Monte Carlo methods

| Citation | Quality | One-line summary |
|----------|---------|------------------|
| Broadie & Glasserman (1997), “Pricing American-style securities using simulation” | PRIMARY | Simulation approaches for Americans |
| Glasserman’s broader MC papers (various) | PEER-REVIEWED | Greeks, VR, stochastic mesh—see book synthesis |

---

## Risk measures

| Citation | Quality | One-line summary |
|----------|---------|------------------|
| Artzner et al. (1999), coherent risk measures | PRIMARY | Axioms; VaR coherence critique context |
| Acerbi & Tasche / Rockafellar & Uryasev on ES/CVaR | PRIMARY / PEER-REVIEWED | Tail expectation optimization links |

---

## How to cite in Robber Baron docs

Use author–year–title in prose; put DOI/URL in [`../24-references/sources.yaml`](../24-references/sources.yaml) when known. Prefer PRIMARY sources when naming algorithms (e.g., “Heston (1993) SV”).
