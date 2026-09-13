# ADR-002: Robber Baron Owns Quant Computation

- **Status:** Accepted (architectural intent)
- **Date:** 2026-09-13
- **Brand:** Robber Baron

## Context

The ecosystem needs a place where features, ML forecasts, strategy construction, Monte Carlo, risk, validation, and scoring cohere into research results. If these responsibilities scatter across Floppydisk (data) and General.exchange (product), mathematical contracts fragment and accountability blurs.

## Decision

**Robber Baron owns quantitative computation** for the pipeline from canonicalization-for-research through research result publication (**PLANNED** components). Neighbor systems may display or govern outputs but do not re-implement the core quant spine as a second source of truth.

## Consequences

### Positive

- Clear engineering ownership for forecast/strategy math  
- One place to enforce walk-forward and leakage discipline  
- Stable artifact schemas for downstream consumers  

### Negative / risks

- Risk of Robber Baron scope creep into data lake or brokerage  
- Product teams may pressure for “just a quick signal endpoint” that bypasses validation  

### Mitigations

- Enforce boundaries in [../service-boundaries.md](../service-boundaries.md)  
- Require validation summaries on published research results  

## Related

- [../architecture.md](../architecture.md)  
- [ADR-001](01-architecture/adr/ADR-001-floppydisk-data-layer)  
- [ADR-003](01-architecture/adr/ADR-003-general-exchange-downstream)  
