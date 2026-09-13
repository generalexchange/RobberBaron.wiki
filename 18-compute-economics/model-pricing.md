# Model Pricing

> **Status:** RESEARCH / PLANNED. Implementation status: **PLANNED**.  
> **Brand:** Robber Baron  
> **Companions:** [`../17-strategy-marketplace/model-registry.md`](../17-strategy-marketplace/model-registry.md), [`signal-pricing.md`](18-compute-economics/signal-pricing), [`compute-pricing.md`](18-compute-economics/compute-pricing)

---

## Simple View

**Model pricing** covers access to model artifacts and inference—subscriptions, per-call fees, seat licenses—independent of whether the model is any good in live markets.

Tier may gate *eligibility* to list; tier is not a price of alpha.

---

## Practical View — SKU shapes (intent)

| SKU | Delivers |
|-----|----------|
| Card-only | Documentation access |
| Research weights | Offline research use |
| Hosted inference | Metered calls |
| Fine-tune rights | Separate license |

> **WARNING**
> Higher verification tier must not be sold as higher expected return.

---

## Mathematical View

Revenue decomposes into license fee \(L\) plus inference \(\langle p, u\rangle\). Quality \(T\) constrains listing, not \(\mathbb{E}[r]\).

---

## Related pages

- [`../17-strategy-marketplace/licensing.md`](../17-strategy-marketplace/licensing.md)  
- [`usage-credits.md`](18-compute-economics/usage-credits)  

---

*Charge for access—disclose uncertainty for free.*
