# Monte Carlo Documentation Index

**Section:** `docs/11-monte-carlo/`  
**Product:** Robber Baron  
**Audience:** Researchers building (or reviewing) the planned uncertainty-propagation stack.

> **Status:** RESEARCH / PLANNED. No Monte Carlo engine code exists in this repository yet.  
> **Brand:** Robber Baron  
> **ADR:** [ADR-007](../01-architecture/adr/ADR-007-monte-carlo-uncertainty-engine.md)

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
| [monte-carlo-overview.md](11-monte-carlo/monte-carlo-overview) | Immersive intro: cloud of paths |
| [random-processes.md](11-monte-carlo/random-processes) | Randomness in time |
| [pseudo-random-numbers.md](11-monte-carlo/pseudo-random-numbers) | PRNGs, seeds, reproducibility |
| [quasi-monte-carlo.md](11-monte-carlo/quasi-monte-carlo) | Low-discrepancy sequences |
| [brownian-motion.md](11-monte-carlo/brownian-motion) | Wiener process |
| [geometric-brownian-motion.md](11-monte-carlo/geometric-brownian-motion) | \(dS=\mu S\,dt+\sigma S\,dW\) |
| [stochastic-processes.md](11-monte-carlo/stochastic-processes) | OU, jump diffusion, Lévy |
| [path-generation.md](11-monte-carlo/path-generation) | Discretization & schemes |
| [variance-reduction.md](11-monte-carlo/variance-reduction) | Overview of VR |
| [antithetic-variates.md](11-monte-carlo/antithetic-variates) | Antithetics |
| [control-variates.md](11-monte-carlo/control-variates) | Controls |
| [importance-sampling.md](11-monte-carlo/importance-sampling) | IS for rare events |
| [stratified-sampling.md](11-monte-carlo/stratified-sampling) | Stratification |
| [latin-hypercube.md](11-monte-carlo/latin-hypercube) | LHS |
| [convergence.md](11-monte-carlo/convergence) | Rates & diagnostics |
| [confidence-intervals.md](11-monte-carlo/confidence-intervals) | Error bars that aren’t theater |
| [parallel-simulation.md](11-monte-carlo/parallel-simulation) | Parallelism |
| [gpu-simulation.md](11-monte-carlo/gpu-simulation) | GPU considerations |
| [monte-carlo-performance.md](11-monte-carlo/monte-carlo-performance) | Rust may help—not always faster |
| [ml-monte-carlo.md](11-monte-carlo/ml-monte-carlo) | Signature chapter: ML→MC→risk |

---

## Related

- [../09-options/monte-carlo-options.md](../09-options/monte-carlo-options.md)  
- [../10-strategies/ml-to-strategy-selection.md](../10-strategies/ml-to-strategy-selection.md)  
- [../12-risk/](../12-risk/)  
- [../01-architecture/adr/ADR-005-rust-for-performance-sim.md](../01-architecture/adr/ADR-005-rust-for-performance-sim.md)  

---

*Robber Baron Monte Carlo — clouds of futures, not certificates of profit.*
