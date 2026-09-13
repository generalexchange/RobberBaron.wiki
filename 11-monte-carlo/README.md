# Monte Carlo Documentation Index

**Section:** `docs/11-monte-carlo/`  
**Product:** Robber Baron  
**Audience:** Researchers building (or reviewing) the planned uncertainty-propagation stack.

> **Status:** RESEARCH / PLANNED. No Monte Carlo engine code exists in this repository yet.  
> **Brand:** Robber Baron  
> **ADR:** [ADR-007](01-architecture/adr/ADR-007-monte-carlo-uncertainty-engine)

---

## Purpose

Monte Carlo is Robber Baron’s intended **uncertainty engine**: sample futures consistent with forecast dynamics, push strategy payoffs through paths, summarize risk. MC does not invent information beyond inputs and models.

**Signature research loop:**

```text
ML → forecast → MC → payoff → risk
```

---

## Document Map

| Document | Role |
|----------|------|
| [monte-carlo-overview.md](monte-carlo-overview) | Immersive intro: cloud of paths |
| [random-processes.md](random-processes) | Randomness in time |
| [pseudo-random-numbers.md](pseudo-random-numbers) | PRNGs, seeds, reproducibility |
| [quasi-monte-carlo.md](quasi-monte-carlo) | Low-discrepancy sequences |
| [brownian-motion.md](brownian-motion) | Wiener process |
| [geometric-brownian-motion.md](geometric-brownian-motion) | \(dS=\mu S\,dt+\sigma S\,dW\) |
| [stochastic-processes.md](stochastic-processes) | OU, jump diffusion, Lévy |
| [path-generation.md](path-generation) | Discretization & schemes |
| [variance-reduction.md](variance-reduction) | Overview of VR |
| [antithetic-variates.md](antithetic-variates) | Antithetics |
| [control-variates.md](control-variates) | Controls |
| [importance-sampling.md](importance-sampling) | IS for rare events |
| [stratified-sampling.md](stratified-sampling) | Stratification |
| [latin-hypercube.md](latin-hypercube) | LHS |
| [convergence.md](convergence) | Rates & diagnostics |
| [confidence-intervals.md](confidence-intervals) | Error bars that aren’t theater |
| [parallel-simulation.md](parallel-simulation) | Parallelism |
| [gpu-simulation.md](gpu-simulation) | GPU considerations |
| [monte-carlo-performance.md](monte-carlo-performance) | Rust may help—not always faster |
| [ml-monte-carlo.md](ml-monte-carlo) | Signature chapter: ML→MC→risk |

---

## Related

- [../09-options/monte-carlo-options.md](09-options/monte-carlo-options)  
- [../10-strategies/ml-to-strategy-selection.md](10-strategies/ml-to-strategy-selection)  
- [../12-risk/](12-risk/)  
- [../01-architecture/adr/ADR-005-rust-for-performance-sim.md](01-architecture/adr/ADR-005-rust-for-performance-sim)  

---

*Robber Baron Monte Carlo — clouds of futures, not certificates of profit.*
