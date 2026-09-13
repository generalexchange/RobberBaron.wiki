# Path Generation

> **Status:** RESEARCH / PLANNED  
> **Brand:** Robber Baron  
> **Disclaimer:** Pretty path plots are illustrations. Risk lives in the distribution of functionals, not in a single trajectory’s drama.

---

## Simple View

**Path generation** is the craft of turning a probabilistic specification into concrete trajectories \(S^{(k)}_{t_0},\ldots,S^{(k)}_{t_n}\). It sits between the forecast object \(\hat{F}\) and the payoff engine: without faithful paths, Monte Carlo is theater.

Good path generation respects the measure, the discretization, dependence across assets and time, and the information a strategy is allowed to see.

> **IMPORTANT**
> Generating paths under one model and scoring them as if another model were true is a silent category error.

---

## Practical View

### Pipeline

1. **Specify** process + parameters + measure.  
2. **Discretize** time grid aligned to strategy decisions / fixings.  
3. **Draw** noise (PRNG, QMC, stratified terminal + bridge).  
4. **Map** noise → states (exact GBM step, Euler–Maruyama, etc.).  
5. **Apply** strategy rules adapted to available information.  
6. **Record** seeds, versions, \(K\), grid.

```mermaid
flowchart TB
  Spec[Process spec] --> Noise[Noise draws]
  Noise --> Map[State mapping]
  Map --> Paths[Path tensor]
  Paths --> Pi[Payoff / risk]
```

### Construction techniques

| Technique | Role |
|-----------|------|
| Incremental Euler / Milstein | General SDEs |
| Exact log-Euler for GBM | Marginal-exact on grid |
| Brownian bridge | Fill path given terminals (stratification, QMC)  
| Piecewise constant vol | Simple smile-agnostic scenarios |
| Jump thinning | Add Poisson events on top of diffusion |

> **RESEARCH NOTE**
> For options with discrete monitoring, the simulation grid should include monitoring dates—not merely a uniform mesh that skips fixings.

> **WARNING**
> Lookahead in pathwise strategies (using \(S_{t+1}\) at decision \(t\)) recreates [lookahead-bias.md](../14-backtesting/lookahead-bias.md) inside the simulator.

---

## Mathematical View

Given driving noise \(Z\) in a high-dimensional cube or Gaussian space, a measurable map \(\Psi\) yields

\[
S^{(k)}=\Psi(Z^{(k)};\theta).
\]

Monte Carlo estimates \(\mathbb{E}[g(S)]\approx\frac1K\sum_k g(S^{(k)})\).

Strong order vs weak order of SDE schemes: weak order governs expectation errors for smooth \(g\); barrier / digital payoffs behave worse—may need smoothing or large grids.

Brownian bridge: conditional on \(W_T\), intermediate \(W_t\) are Gaussian with known mean/variance—enables terminal stratification without abandoning path dependence.

---

## Failure Modes

| Failure | Impact |
|---------|--------|
| Grid skips events | Wrong Asians/barriers |
| Independent assets wrongly | Undiversified fantasy |
| Seed collision in parallel | Correlated “independent” runs |
| Float underflow to 0 | Bogus wipeouts |
| Strategy peeking | Optimistic Π |

---

## How Robber Baron Might Use This (PLANNED)

- Central path engine shared by pricing experiments and strategy evaluation.  
- Enforce decision clocks and PIT information sets inside simulation.  
- Emit path metadata into ResearchResult for reproducibility.  
- Support GBM baseline + richer forecast-driven generators.

Correct path plumbing ≠ profitability.

---

## Related

- [brownian-motion.md](11-monte-carlo/brownian-motion)  
- [geometric-brownian-motion.md](11-monte-carlo/geometric-brownian-motion)  
- [stochastic-processes.md](11-monte-carlo/stochastic-processes)  
- [pseudo-random-numbers.md](11-monte-carlo/pseudo-random-numbers)  
- [parallel-simulation.md](11-monte-carlo/parallel-simulation)  
- [monte-carlo-overview.md](11-monte-carlo/monte-carlo-overview)  
