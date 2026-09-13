# Compute Pricing

> **Status:** RESEARCH / PLANNED. Implementation status: **PLANNED**.  
> **Brand:** Robber Baron  
> **Companions:** [`compute-metering.md`](18-compute-economics/compute-metering), [`usage-credits.md`](18-compute-economics/usage-credits), [`../16-research/research-hardware.md`](../16-research/research-hardware.md)

---

## Simple View

**Compute pricing** maps metered usage and hardware class to credits or currency. No live price list exists in this repo.

> **IMPORTANT**
> Any example numbers in future policy docs must be labeled illustrative. This encyclopedia intentionally omits fake \$/hour figures.

---

## Practical View — Design knobs

| Knob | Intent |
|------|--------|
| Hardware class multipliers | CPU vs accelerator |
| Priority queues | Latency classes |
| Cache hit discounts | Encourage reuse |
| Failed job policy | Partial charge vs full |
| Local zero-price mode | Dev machines |

Pricing must not incentivize skipping validation to save credits.

---

## Mathematical View

Price \(p(h)\) per meter on hardware class \(h\); total \(\sum_i p(h_i) u_i\). Versioned schedules \(p_v\).

---

## Related pages

- [`model-pricing.md`](18-compute-economics/model-pricing)  
- [`cosmos-architecture.md`](18-compute-economics/cosmos-architecture)  

---

*Price the machine honestly—or don’t price it yet.*
