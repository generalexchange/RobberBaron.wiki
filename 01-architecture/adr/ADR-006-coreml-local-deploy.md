# ADR-006: Core ML for Local Deploy

- **Status:** Proposed (architectural intent)
- **Date:** 2026-09-13
- **Brand:** Robber Baron

## Context

Some product scenarios may benefit from on-device or local inference (latency, privacy, offline). Apple Core ML is one deployment target. Conversion is lossy in practice: ops support, numerics, and pre/post-processing can diverge from the Python reference.

## Decision

**Core ML is an optional local deployment path** for selected trained models (**PLANNED**), not a training authority and not a general numerical engine for pricing, Greeks, or Monte Carlo. Shipping a Core ML bundle requires a fidelity battery against reference outputs with explicit tolerances and a model card noting device targets.

## Consequences

### Positive

- Enables local inference where product needs it  
- Keeps server-side research/training as source of truth  

### Negative / risks

- Silent numeric drift interpreted as signal  
- Engineering cost of conversion + monitoring  

### Mitigations

- Gate on parity; reject “close enough” without metrics  
- Keep feature pre/post processing versioned with the bundle  

## Related

- [../python-rust-coreml.md](../python-rust-coreml.md)  
- [ADR-004](01-architecture/adr/ADR-004-python-for-research)  
