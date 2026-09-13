# Geometric Brownian Motion

> **Status:** RESEARCH / PLANNED  
> **Brand:** Robber Baron  
> **Disclaimer:** GBM is a pedagogical and computational baseline—not a claim that log-returns are i.i.d. normal in live markets.

---

## Simple View

**Geometric Brownian motion (GBM)** lets a price \(S_t\) grow exponentially with a deterministic drift and a Brownian wrinkle. In log space it is arithmetic Brownian motion; in price space it stays positive. It is the blackboard workhorse behind Black–Scholes and countless Monte Carlo tutorials.

Robber Baron treats GBM as a **reference generator**: useful for unit tests, control variates, and sanity baselines. Forecast research should usually outgrow pure GBM when evaluating real strategies—fat tails, vol clustering, and jumps matter.

> **IMPORTANT**
> A strategy that “works” under GBM may fail under jump-diffusions. Always state the generator in the ResearchResult.

---

## Practical View

### Exact simulation (preferred)

Over \(\Delta t\), with constant \(\mu,\sigma\):

\[
S_{t+\Delta t}=S_t\exp\Big((\mu-\tfrac12\sigma^2)\Delta t+\sigma\sqrt{\Delta t}\,Z\Big),\quad Z\sim\mathcal{N}(0,1).
\]

No Euler bias for the marginal of \(S\) on the grid. Path-dependent functionals still feel discrete observation.

### When GBM is appropriate in-lab

| Use | Rationale |
|-----|-----------|
| Pipeline tests | Known moments, closed-form vanillas |
| Control variates | Analytic anchors |
| Teaching / docs | Transparent dynamics |
| Crude baselines | Compare richer \(\hat{F}\) against GBM |

```mermaid
flowchart LR
  W[Brownian W] --> Log[Log S dynamics]
  Log --> S[S_t > 0]
  S --> Pi[Strategy payoff Π]
```

> **RESEARCH NOTE**
> Align \((\mu,\sigma)\) with the **evaluation measure**: real-world forecast vs risk-neutral pricing. Mixing them silently is a research bug (see ADR-008 spirit).

> **WARNING**
> Calibrating \(\sigma\) to historical realized vol and then treating GBM paths as “the” future distribution ignores vol-of-vol and jumps—understates [tail-risk.md](../12-risk/tail-risk.md).

---

## Mathematical View

SDE:

\[
dS_t=\mu S_t\,dt+\sigma S_t\,dW_t.
\]

Solution:

\[
S_t=S_0\exp\Big((\mu-\tfrac12\sigma^2)t+\sigma W_t\Big).
\]

Thus \(\log S_t\sim\mathcal{N}\big(\log S_0+(\mu-\tfrac12\sigma^2)t,\ \sigma^2 t\big)\).

Moments: \(\mathbb{E}[S_t]=S_0 e^{\mu t}\), \(\mathrm{Var}(S_t)=S_0^2 e^{2\mu t}(e^{\sigma^2 t}-1)\).

Risk-neutral GBM for equities with dividend yield \(q\): replace \(\mu\) by \(r-q\).

Multi-asset: \(dS^i=\mu_i S^i dt+\sigma_i S^i dW^i\) with \(d\langle W^i,W^j\rangle=\rho_{ij}dt\).

---

## Failure Modes

| Failure | Consequence |
|---------|-------------|
| Euler on \(\log\) incorrectly | Bias / negativity bugs |
| Constant \(\sigma\) for options books | Misses smile / skew dynamics |
| Using GBM ES as “the” risk | Thin tails |
| Horizon mismatch | \(\sigma\sqrt{T}\) scaling abused |
| No seed / param logging | Irreproducible clouds |

---

## How Robber Baron Might Use This (PLANNED)

- Default smoke-test generator for Monte Carlo → payoff → risk plumbing.  
- Baseline comparator against ML forecast distributions in case studies.  
- Control-variate host for nearby claims.  
- Never the sole generator for publication-grade strategy evaluation when richer \(\hat{F}\) exists.

GBM unit tests passing ≠ profitability.

---

## Related

- [brownian-motion.md](11-monte-carlo/brownian-motion)  
- [path-generation.md](11-monte-carlo/path-generation)  
- [stochastic-processes.md](11-monte-carlo/stochastic-processes)  
- [../09-options/black-scholes.md](../09-options/black-scholes.md)  
- [ml-monte-carlo.md](11-monte-carlo/ml-monte-carlo)  
- [monte-carlo-overview.md](11-monte-carlo/monte-carlo-overview)  
