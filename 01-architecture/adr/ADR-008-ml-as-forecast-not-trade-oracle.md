# ADR-008: ML as Forecast, Not Trade Oracle

- **Status:** Accepted (architectural intent)
- **Date:** 2026-09-13
- **Brand:** Robber Baron

## Context

Machine learning is often mis-sold as an autonomous trader. Point classifications (“buy/sell”) discard uncertainty, horizon structure, and the need for strategy/risk layers. Product stakeholders may request direct trade outputs from models to “simplify the stack.”

## Decision

**ML in Robber Baron produces forecast structure—preferably distributional—over defined horizons** (**PLANNED**). Trade-like actions emerge only after strategy construction, Monte Carlo, risk, validation, and scoring, and even then as research artifacts subject to General.exchange policy. Models are not authorized as standalone oracles.

## Consequences

### Positive

- Preserves uncertainty through the stack  
- Forces explicit strategy and risk reasoning  
- Reduces overconfident UX  

### Negative / risks

- Longer path from model to user-visible action  
- Pressure to add a “bypass” endpoint  

### Mitigations

- Reject research results lacking forecast + validation sections  
- LLM narratives must not invent trades without numeric backing  

## Related

- [../architecture.md](../architecture.md)  
- [ADR-007](01-architecture/adr/ADR-007-monte-carlo-uncertainty-engine)  
- [ADR-010](01-architecture/adr/ADR-010-walk-forward-validation)  
