# Model Registry (Marketplace)

> **Status:** RESEARCH / PLANNED. Implementation status: **PLANNED**.  
> **Brand:** Robber Baron  
> **Companions:** [`../15-model-validation/model-card-template.md`](15-model-validation/model-card-template), [`model-lifecycle.md`](model-lifecycle), [`../16-research/experiment-registry.md`](16-research/experiment-registry)

---

## Simple View

The **model registry** catalogs model cards, versions, tiers, health, and license terms for discovery and consumption.

---

## Practical View

### Entries include

- model_id / versions  
- card pointer  
- verification_tier  
- health  
- license class  
- inference endpoints or delivery mode (**PLANNED**)  
- pricing refs ([`../18-compute-economics/model-pricing.md`](18-compute-economics/model-pricing))  
- lineage to experiments  

> **WARNING**
> Registry publish requires minimum card completeness; UNVERIFIED may be private-only.

---

## Mathematical View

Registry is an indexed set of immutable versions \(m_{i,v}\) with pointers to evidence \(E_{i,v}\).

---

## Related pages

- [`verification.md`](verification)  
- [`auditability.md`](auditability)  

---

*Versions are sacred; overwrites are lies.*
