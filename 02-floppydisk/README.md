# Floppydisk Documentation Index

> How **Robber Baron** consumes **Floppydisk** — data, clocks, quality, and provenance.  
> Integration software is **PLANNED**. Concepts are binding intent.

---

## Chapters

| Document | Summary |
|----------|---------|
| [data-layer.md](data-layer) | Floppydisk as system of record; what RB expects |
| [robber-baron-data-contract.md](robber-baron-data-contract) | §35 Floppydisk → Robber Baron interface boundary |
| [canonical-market-state.md](canonical-market-state) | Coherent PIT market state for features |
| [historical-data.md](historical-data) | Research-grade history vs convenience extracts |
| [point-in-time-data.md](point-in-time-data) | **Required:** look-ahead, leakage, revisions, survivorship |
| [data-provenance.md](data-provenance) | Lineage from source to research result |
| [data-quality.md](data-quality) | Flags, fitness for use, cleaning hazards |
| [data-versioning.md](data-versioning) | Pins, immutability, migrations |

---

## Related architecture

- [ADR-001 Floppydisk data layer](01-architecture/adr/ADR-001-floppydisk-data-layer)  
- [ADR-009 Point-in-time data](01-architecture/adr/ADR-009-point-in-time-data)  
- [Service boundaries](01-architecture/service-boundaries)  
- [Market data domains](03-market-data/)  

---

*Floppydisk holds the clocks. Robber Baron must honor them.*
