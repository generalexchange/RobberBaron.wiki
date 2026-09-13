# Data Versioning

> **Status:** Concept + **PLANNED** version pins across Floppydisk and Robber Baron  
> **Brand:** Robber Baron

---

## Purpose

Versioning makes time travel intentional: you can re-run yesterday’s research on yesterday’s world, or deliberately upgrade.

### Three levels

| Level | Focus |
|-------|-------|
| **L1** | Pins beat vibes |
| **L2** | What gets versioned |
| **L3** | Migration and compatibility |

---

## 1. L1 — Intuition

If two researchers disagree about a result, the first question is not “who is smarter?” but “**which versions**?”

---

## 2. L2 — Version surfaces

| Surface | Owner | Why |
|---------|-------|-----|
| Floppydisk dataset / snapshot version | Floppydisk | Data pin |
| Schema version | Floppydisk / RB | Parse compatibility |
| CMS `policy_version` | Robber Baron | Adjustment / calendar policy |
| Feature set version | Robber Baron | Definition identity |
| Model recipe / weights id | Robber Baron | Learner identity |
| Score / validation recipe versions | Robber Baron | Metric identity |
| Code version (git sha) | Robber Baron | Transform identity |

```mermaid
flowchart TB
  V1[Floppydisk vF] --> R[Research run]
  V2[Features vX] --> R
  V3[Model vM] --> R
  V4[Score vS] --> R
  R --> ART[Research result cites all]
```

> **Invariant:** A published research result enumerates its version vector.

---

## 3. Immutability rules (intent)

- Published Floppydisk versions are immutable; corrections produce new versions.  
- Robber Baron caches may be deleted and rebuilt from pins.  
- “Latest” is a moving pointer — research runs should not depend on naked `latest` without recording resolved ids.

---

## 4. L3 — Migrations

| Change type | Compatibility approach |
|-------------|------------------------|
| Additive schema fields | Usually backward compatible |
| Semantic change to a field | New version; do not silently redefine |
| Adjustment policy change | New `policy_version`; expect return series shifts |
| Score reformulation | New `score_version`; old ranks not comparable |

---

## 5. Related

- [data-provenance.md](02-floppydisk/data-provenance)  
- [data-layer.md](02-floppydisk/data-layer)  
- [../01-architecture/adr/ADR-001-floppydisk-data-layer.md](../01-architecture/adr/ADR-001-floppydisk-data-layer.md)  
