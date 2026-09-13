# Model Health (Marketplace)

> **Status:** RESEARCH / PLANNED. Implementation status: **PLANNED**.  
> **Brand:** Robber Baron  
> **Companions:** [`../15-model-validation/model-health.md`](../15-model-validation/model-health.md), [`model-lifecycle.md`](17-strategy-marketplace/model-lifecycle)

---

## Simple View

Marketplace listings show **health** so consumers see drift and operational status beside tier—not instead of tier.

---

## Practical View

| State (examples) | Meaning |
|------------------|---------|
| Healthy | Monitors within policy |
| Degraded | Drift/alerts active |
| Suspended | Serving paused |
| Retired | No new consumption |
| Unknown | Insufficient telemetry |

> **WARNING**
> “Healthy” ≠ “making money.”

Auto-unlisting on severe integrity failure is desired behavior (**PLANNED**).

---

## Related pages

- [`verification.md`](17-strategy-marketplace/verification)  
- [`../16-research/observability.md`](../16-research/observability.md)  

---

*Health is operational truth—not market prophecy.*
