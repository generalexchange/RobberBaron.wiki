# ADR-009: Point-in-Time Data Discipline

- **Status:** Accepted (architectural intent)
- **Date:** 2026-09-13
- **Brand:** Robber Baron

## Context

Look-ahead bias and leakage are the quiet assassins of quant research. Joining on symbol and date alone ignores when information became knowable, vendor revisions, and announcement vs effective times. Without a PIT discipline, walk-forward validation becomes cosplay.

## Decision

**All Robber Baron training, inference, and feature joins obey point-in-time rules** grounded in Floppydisk clocks: especially `as_of` / `event_time` and `available_at`, plus revision identifiers (**PLANNED** enforcement). Features and labels at decision time \(t\) may only use information with `available_at ≤ t` (plus explicit embargo rules where needed).

## Consequences

### Positive

- Research credibility  
- Alignment with Floppydisk as data layer  
- Auditable artifacts  

### Negative / risks

- More complex joins; slower naive prototypes  
- Requires high-quality `available_at` from Floppydisk  

### Mitigations

- Prefer failing closed on missing availability clocks  
- Deep guidance in [../../02-floppydisk/point-in-time-data.md](../../02-floppydisk/point-in-time-data.md)  

## Related

- [ADR-001](01-architecture/adr/ADR-001-floppydisk-data-layer)  
- [ADR-010](01-architecture/adr/ADR-010-walk-forward-validation)  
- [../data-flow.md](../data-flow.md)  
