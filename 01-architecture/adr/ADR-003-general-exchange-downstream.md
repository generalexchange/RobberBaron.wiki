# ADR-003: General.exchange Is Downstream

- **Status:** Accepted (architectural intent)
- **Date:** 2026-09-13
- **Brand:** Robber Baron

## Context

General.exchange is the product surface for users. It needs research outputs (theses, biases, strategies, risk summaries) but also product policy, UX, and governance. If General.exchange becomes a second quant engine—or if Robber Baron becomes entangled with UX concerns—both systems degrade.

## Decision

**General.exchange is a downstream consumer** of Robber Baron research artifacts (**PLANNED** integration). It may filter, delay, annotate, or refuse to surface results under product policy. It is not the system of record for Floppydisk data, nor the Monte Carlo / scoring engine of record.

## Consequences

### Positive

- Product can move UX without rewriting quant math  
- Policy gates sit where user obligations live  
- Robber Baron remains research-auditable  

### Negative / risks

- Denormalized UX tables might be mistaken for training data  
- Latency expectations may pressure unsafe shortcuts upstream  

### Mitigations

- Artifacts remain authoritative for disputes  
- No training on UI-only projections without explicit redesign  

## Related

- [../service-boundaries.md](../service-boundaries.md)  
- [ADR-002](01-architecture/adr/ADR-002-robber-baron-owns-quant-computation)  
