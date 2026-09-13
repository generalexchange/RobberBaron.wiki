# Floppydisk Documentation Index

> How **Robber Baron** consumes **Floppydisk** — data, clocks, quality, and provenance.  
> Integration software is **PLANNED**. Concepts are binding intent.

---

## Chapters

| Document | Summary |
|----------|---------|
| [data-layer.md](02-floppydisk/data-layer) | Floppydisk as system of record; what RB expects |
| [canonical-market-state.md](02-floppydisk/canonical-market-state) | Coherent PIT market state for features |
| [historical-data.md](02-floppydisk/historical-data) | Research-grade history vs convenience extracts |
| [point-in-time-data.md](02-floppydisk/point-in-time-data) | **Required:** look-ahead, leakage, revisions, survivorship |
| [data-provenance.md](02-floppydisk/data-provenance) | Lineage from source to research result |
| [data-quality.md](02-floppydisk/data-quality) | Flags, fitness for use, cleaning hazards |
| [data-versioning.md](02-floppydisk/data-versioning) | Pins, immutability, migrations |

---

## Related architecture

- [ADR-001 Floppydisk data layer](../01-architecture/adr/ADR-001-floppydisk-data-layer.md)  
- [ADR-009 Point-in-time data](../01-architecture/adr/ADR-009-point-in-time-data.md)  
- [Service boundaries](../01-architecture/service-boundaries.md)  
- [Market data domains](../03-market-data/)  

---

*Floppydisk holds the clocks. Robber Baron must honor them.*
