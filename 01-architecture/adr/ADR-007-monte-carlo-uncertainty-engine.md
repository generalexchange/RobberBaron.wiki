# ADR-007: Monte Carlo as Uncertainty Engine

- **Status:** Accepted (architectural intent)
- **Date:** 2026-09-13
- **Brand:** Robber Baron

## Context

Options and strategy payoffs are nonlinear. Point forecasts hide the questions that matter: tail loss, probability of limit breach, distribution of P&amp;L. Teams sometimes treat Monte Carlo as a way to “create” confidence intervals without grounding in forecast objects—or conversely skip MC and eyeball payoffs.

## Decision

**Monte Carlo is Robber Baron’s primary uncertainty propagation engine** for strategy evaluation (**PLANNED**). It consumes forecast distributions (or explicit scenario sets) and strategy payoffs, emitting simulation summaries that feed risk and scoring. MC metadata (seeds, path counts, assumptions) is first-class. Monte Carlo does not invent information beyond its inputs and models.

## Consequences

### Positive

- Honest handling of nonlinear payoffs  
- Shared language between research and production sims  

### Negative / risks

- False precision from too few paths  
- Compute cost motivating unsafe shortcuts  

### Mitigations

- Document variance / convergence checks in research results  
- Rust acceleration when measured ([ADR-005](01-architecture/adr/ADR-005-rust-for-performance-sim))  

## Related

- [../computation-flow.md](../computation-flow.md)  
- [ADR-008](01-architecture/adr/ADR-008-ml-as-forecast-not-trade-oracle)  
