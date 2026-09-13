# Stochastic Processes

> **Status:** RESEARCH / PLANNED  
> **Brand:** Robber Baron  
> **Disclaimer:** Choosing a process is a modeling act. Formal elegance does not imply empirical adequacy.

---

## Simple View

A **stochastic process** is a random variable indexed by time—a path-valued lottery ticket. Prices, rates, volatilities, and forecast states are processes. Robber Baron’s Monte Carlo engine exists to push **functionals of processes** (strategy P&amp;L, drawdown, breaches) into empirical distributions.

The catalog is large: diffusions, jump-diffusions, regime-switching chains, rough vol, discrete-time AR/GARCH cousins. The research question and the forecast object \(\hat{F}\) should pick the process—not habit.

> **IMPORTANT**
> “We simulated paths” is incomplete. **Which process, which measure, which discretization, which \(K\)?** Incomplete answers make results non-reproducible.

---

## Practical View

### Process families (descriptive)

| Family | Paths | Typical use |
|--------|-------|-------------|
| Diffusion (GBM, OU) | Continuous | Baselines, rates, mean reversion |
| Jump-diffusion | Discontinuous | Crash / gap studies |
| Stochastic vol | Continuous \(S\), random \(\sigma\) | Smile-aware research |
| Regime-switching | Piecewise laws | Bull/bear narrative tests |
| Discrete-time | Bars / returns | ML forecast interfaces |

```mermaid
flowchart TB
  F[Forecast F-hat] --> Proc[Process class]
  Proc --> Disc[Discretization]
  Disc --> Paths[Path ensemble]
  Paths --> G[Functional g]
```

### Lab selection checklist (PLANNED)

1. Does the research claim care about gaps? → jumps or discrete shocks.  
2. Is vol itself uncertain? → stochastic vol or predictive vol distribution.  
3. Multi-asset? → correlation / factor structure explicit.  
4. Horizon vs microstructure? → don’t simulate ticks for monthly holdings without reason.  
5. Measure: \(\hat{\mathbb{P}}\) vs \(\mathbb{Q}\) labeled.

> **RESEARCH NOTE**
> ML may emit parameters of a process, residuals for bootstrap, or direct scenario trees. All are valid **interfaces** into MC—document which.

> **WARNING**
> Mixing a risk-neutral diffusion with real-world historical means produces a hybrid that answers no clean question.

---

## Mathematical View

A process \(X=(X_t)_{t\in\mathcal{T}}\) on \((\Omega,\mathcal{F},\mathbb{P})\) with filtration \((\mathcal{F}_t)\). Diffusions often written

\[
dX_t=b(t,X_t)\,dt+\sigma(t,X_t)\,dW_t.
\]

Jump-diffusions add a compensated Poisson random measure. Semimartingales are the natural class for no-arbitrage pricing theory; research forecasting need not stay inside that class but must stay **honest about assumptions**.

Path functionals: \(g(X_{[0,T]})\) — European \(g(X_T)\), Asian averages, barriers, drawdowns \(\sup_{s\le t}(M_s-X_s)\), strategy P&amp;L with trading rules adapted to \(\mathcal{F}_t\).

Weak vs strong solutions, uniqueness, and Feller properties matter for theory; for engineering, **test invariants** (positivity, martingale property under \(\mathbb{Q}\), known moments).

---

## Failure Modes

| Failure | Result |
|---------|--------|
| Undocumented process | Irreproducible paper |
| Wrong time grid | Biased path stats |
| Parameter from mismatched measure | Nonsense metrics |
| Over-complex process, tiny \(K\) | Pure noise |
| Process ≠ forecast object | Pipeline theater |

---

## How Robber Baron Might Use This (PLANNED)

- Maintain a registry of generators with versioned parameters and measure tags.  
- Map ML outputs into process interfaces (see [ml-monte-carlo.md](11-monte-carlo/ml-monte-carlo)).  
- Prefer the simplest process that stresses the research claim; escalate complexity when failure modes demand it.  
- Pair with [path-generation.md](11-monte-carlo/path-generation) and [random-processes.md](11-monte-carlo/random-processes).

Selecting a process carefully ≠ profitability.

---

## Related

- [random-processes.md](11-monte-carlo/random-processes)  
- [brownian-motion.md](11-monte-carlo/brownian-motion)  
- [geometric-brownian-motion.md](11-monte-carlo/geometric-brownian-motion)  
- [path-generation.md](11-monte-carlo/path-generation)  
- [../05-time-series/stochastic-volatility.md](../05-time-series/stochastic-volatility.md)  
- [monte-carlo-overview.md](11-monte-carlo/monte-carlo-overview)  
