# ADR-004: Python for Research

- **Status:** Accepted (architectural intent)
- **Date:** 2026-09-13
- **Brand:** Robber Baron

## Context

Quantitative research requires rapid experimentation across features, models, diagnostics, and validation designs. A systems-language-only research environment would slow falsification of bad ideas—the primary job of research.

## Decision

**Python is the default research language** for Robber Baron (**PLANNED**). Research workflows, reference implementations, ML training, and validation harness orchestration center on Python ecosystems, with pinned environments and reproducible run metadata.

## Consequences

### Positive

- Fast iteration; rich ML/scientific ecosystem  
- Easier onboarding for quant researchers  
- Natural home for reference numerics  

### Negative / risks

- Performance ceilings on some simulations  
- Notebook culture can threaten reproducibility if unmanaged  

### Mitigations

- Promote recipes via metadata + parity, not notebook folklore  
- Use Rust where profiling demands ([ADR-005](01-architecture/adr/ADR-005-rust-for-performance-sim))  

## Related

- [../research-vs-production.md](../research-vs-production.md)  
- [../python-rust-coreml.md](../python-rust-coreml.md)  
