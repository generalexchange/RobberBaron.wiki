# Brownian Motion

> **Status:** RESEARCH / PLANNED  
> **Brand:** Robber Baron  
> **Disclaimer:** Wiener paths are a modeling language, not a claim that markets are continuous martingales.

---

## Simple View

**Brownian motion** (Wiener process) \(W_t\) is the canonical continuous random walk in continuous time: start at 0, wander with independent Gaussian increments, and almost every path is continuous but nowhere differentiable—perpetually jittery ink.

In quantitative finance it is the noise engine beneath diffusion models. Robber Baron uses it as a **building block** for path generators, not as a theological statement about markets.

> **IMPORTANT**
> Continuous paths cannot produce overnight gaps. If your research question cares about jumps, pure Brownian motion is the wrong sole driver.

---

## Practical View

### What practitioners lean on

| Property | Lab consequence |
|----------|-----------------|
| Independent increments | Easy simulation by summing Gaussians |
| Continuous paths | No jump risk unless added |
| Quadratic variation \(t\) | Realized var scales with time |
| Markov | Future depends on present level of \(W\) only |

### Simulation sketch

On a grid \(0=t_0<\cdots<t_n=T\),

\[
W_{t_{i+1}}=W_{t_i}+\sqrt{\Delta t_i}\,Z_i,\qquad Z_i\sim\mathcal{N}(0,1)\ \mathrm{iid}.
\]

For multi-factor: correlate the \(Z\)’s via Cholesky of the correlation matrix.

```mermaid
flowchart LR
  Z[Gaussian shocks] --> Inc[Increments]
  Inc --> W[W path]
  W --> S[Asset SDE]
```

> **RESEARCH NOTE**
> Discretization error (Euler vs exact schemes for \(S\)) is distinct from Monte Carlo error. Shrink \(\Delta t\) and raise \(K\) for different reasons—see [convergence.md](11-monte-carlo/convergence).

> **WARNING**
> Plotting one pretty Brownian path teaches almost nothing about risk functionals. Prefer ensembles and distributional metrics.

---

## Mathematical View

Standard Brownian motion on \([0,\infty)\):

1. \(W_0=0\) a.s.  
2. Independent increments: \(W_t-W_s\) independent of \(\mathcal{F}_s\) for \(t>s\).  
3. \(W_t-W_s\sim\mathcal{N}(0,t-s)\).  
4. Continuous paths a.s.

Then \(\mathbb{E}[W_t]=0\), \(\mathrm{Var}(W_t)=t\), \(\mathrm{Cov}(W_s,W_t)=\min(s,t)\).

**Martingale:** \(W_t\) is a martingale; so is \(W_t^2-t\).

**Brownian bridge** from \((0,0)\) to \((T,x)\): useful in [stratified-sampling.md](11-monte-carlo/stratified-sampling) and [quasi-monte-carlo.md](11-monte-carlo/quasi-monte-carlo) for path construction given terminal values.

Donsker’s theorem: scaled random walks converge weakly to Brownian motion—justifies discrete approximations in spirit, not in every risk metric.

---

## Failure Modes

| Failure | Issue |
|---------|-------|
| Using BM alone for crash studies | No jumps |
| Huge \(\Delta t\) | Path functionals biased |
| Ignoring correlation structure | Wrong joint risk |
| Confusing \(W_t\) with returns | Dimension / units errors |
| One-path storytelling | Anecdote ≠ distribution |

---

## How Robber Baron Might Use This (PLANNED)

- Default noise source inside diffusion generators feeding strategy Monte Carlo.  
- Extend with jumps, stochastic vol, or ML-parameterized increments when research demands.  
- Always label whether evaluation is under \(\hat{\mathbb{P}}\) (forecast) or \(\mathbb{Q}\) (pricing).  
- Pair with [geometric-brownian-motion.md](11-monte-carlo/geometric-brownian-motion) and [path-generation.md](11-monte-carlo/path-generation).

Building BM paths correctly ≠ profitability.

---

## Related

- [geometric-brownian-motion.md](11-monte-carlo/geometric-brownian-motion)  
- [stochastic-processes.md](11-monte-carlo/stochastic-processes)  
- [random-processes.md](11-monte-carlo/random-processes)  
- [path-generation.md](11-monte-carlo/path-generation)  
- [pseudo-random-numbers.md](11-monte-carlo/pseudo-random-numbers)  
- [monte-carlo-overview.md](11-monte-carlo/monte-carlo-overview)  
