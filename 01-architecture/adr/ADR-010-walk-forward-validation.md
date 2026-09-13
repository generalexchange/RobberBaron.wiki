# ADR-010: Walk-Forward Validation

- **Status:** Accepted (architectural intent)
- **Date:** 2026-09-13
- **Brand:** Robber Baron

## Context

Random train/test splits on time series leak the future. Single backtests overfit silent choices. Robber Baron’s research results influence General.exchange; shipping unvalidated recipes is an organizational hazard.

## Decision

**Walk-forward (and related purged/embargoed time-series validation) is mandatory for promotion-grade research results** (**PLANNED** harness). Validation reports are part of the artifact. A model or strategy may exist as an experiment without walk-forward, but it must not be published downstream as a scored research result without an explicit validation verdict (including “failed”).

## Consequences

### Positive

- Stronger filter against false discovery  
- Shared vocabulary for robustness  
- Forces horizon-aware embargos  

### Negative / risks

- Compute cost; slower iteration  
- Debates over fold design and metrics  

### Mitigations

- Version validation recipes like score functions  
- Baselines required (naive forecasts / simple strategies)  

## Related

- [../computation-flow.md](../computation-flow.md)  
- [ADR-008](01-architecture/adr/ADR-008-ml-as-forecast-not-trade-oracle)  
- [ADR-009](01-architecture/adr/ADR-009-point-in-time-data)  
