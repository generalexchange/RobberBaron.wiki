# ADR-001: Floppydisk as the Data Layer

- **Status:** Accepted (architectural intent)
- **Date:** 2026-09-13
- **Brand:** Robber Baron

## Context

Robber Baron needs trustworthy market data, reference data, contextual corpora, and provenance to produce reproducible research. Building a parallel long-term data lake inside Robber Baron would duplicate cost, dilute ownership, and invite subtle symbology/history splits between systems.

Floppydisk is positioned as the platform that curates market data and contextual intelligence (including RAG/CAG substrates) for the broader General.exchange ecosystem.

## Decision

**Floppydisk is the system of record for market data and curated context.** Robber Baron **consumes** Floppydisk via point-in-time, versioned, provenance-bearing interfaces (**PLANNED**). Robber Baron may cache for performance but must treat Floppydisk versions as authoritative. Robber Baron does not become a competing primary data vendor integration layer for historical truth.

## Consequences

### Positive

- Single ownership of data quality, revisions, and licensing conversations  
- Clear audit story for research artifacts (“which Floppydisk version?”)  
- Robber Baron team focuses on quant computation  

### Negative / risks

- Robber Baron velocity depends on Floppydisk API readiness  
- Caching bugs can still create local falsehoods if not reconciled  

### Neutral

- Temporary research extracts are allowed if tagged disposable and non-authoritative  

## Related

- [../service-boundaries.md](../service-boundaries.md)  
- [../../02-floppydisk/data-layer.md](../../02-floppydisk/data-layer.md)  
