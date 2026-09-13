# Data Caching

> **Status:** RESEARCH / PLANNED. Implementation status: **PLANNED**.  
> **Brand:** Robber Baron  
> **Companions:** [`../02-floppydisk/data-versioning.md`](../02-floppydisk/data-versioning.md), [`computational-provenance.md`](16-research/computational-provenance), [`local-compute.md`](16-research/local-compute)

---

## Simple View

**Caching** stores expensive intermediates (features, panels, sim shards) keyed by **content identity** (snapshot + transform hash)—never by “latest.”

---

## Practical View

### Rules

- Key includes data version + code/transform version  
- Cache hits recorded in provenance  
- Invalidation on snapshot bump  
- No cross-experiment leakage of holdout-derived caches into training  

> **IMPORTANT**
> A cache that serves future bars into past features is lookahead as a service.

### Tiers

| Tier | Example |
|------|---------|
| Raw pulls | Vendor/Floppydisk extracts |
| PIT panels | Universe-aligned |
| Features | Transform pipeline outputs |
| Artifacts | MC shards, backtest ledgers |

---

## Mathematical View

Cache is memoization of pure \(f(d, c)\). Impure reads (clock, “now”) forbidden in keys’ value generation for confirmatory paths.

---

## Related pages

- [`../14-backtesting/lookahead-bias.md`](../14-backtesting/lookahead-bias.md)  
- [`../18-compute-economics/compute-metering.md`](../18-compute-economics/compute-metering.md)  

---

*Cache identities—not vibes.*
