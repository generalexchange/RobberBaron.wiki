# ADR-005: Rust for Performance-Sensitive Simulation

- **Status:** Accepted (architectural intent)
- **Date:** 2026-09-13
- **Brand:** Robber Baron

## Context

Monte Carlo and related inner loops can dominate wall-clock time once strategies and universes scale. Blindly accepting Python speed may block production SLAs; blindly rewriting everything in Rust wastes research time and multiplies parity risk.

## Decision

**Rust is planned for performance-sensitive simulation kernels** when measurement shows a bottleneck that matters for promoted recipes. Rust modules must pass parity tests against Python references under documented tolerances. Rust is not a substitute for research process or Floppydisk ownership.

## Consequences

### Positive

- Path to production-grade throughput  
- Explicit seam for optimization without polluting research  

### Negative / risks

- Dual-implementation drift  
- Over-eager rewrites before profiling  

### Mitigations

- Require profiles + golden fixtures before rewrite  
- Shared schemas for seeds, path counts, and summaries  

## Related

- [../python-rust-coreml.md](../python-rust-coreml.md)  
- [ADR-004](01-architecture/adr/ADR-004-python-for-research)  
- [ADR-007](01-architecture/adr/ADR-007-monte-carlo-uncertainty-engine)  
