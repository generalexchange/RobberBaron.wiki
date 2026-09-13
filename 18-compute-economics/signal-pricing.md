# Signal Pricing

> **Status:** RESEARCH / PLANNED. Implementation status: **PLANNED**.  
> **Brand:** Robber Baron  
> **Companions:** [`../17-strategy-marketplace/signal-consumption.md`](../17-strategy-marketplace/signal-consumption.md), [`model-pricing.md`](18-compute-economics/model-pricing)

---

## Simple View

**Signal pricing** is how continuous or batched strategy/model outputs are billed: flat subscription, per-symbol, per-message, or hybrid—**conceptual**.

---

## Practical View

### Considerations

- Latency class differentials  
- Historical vs live feeds  
- Redistribution bans affecting price  
- Fair use / rate limits  
- Credits redemption  

No numeric rate cards here.

> **IMPORTANT**
> Paid signals remain hypotheses. Payment does not upgrade verification logic.

---

## Mathematical View

Stream price may be \(F + \sum_t c(s_t)\) with fixed \(F\) and marginal \(c\).

---

## Related pages

- [`usdc-settlement.md`](18-compute-economics/usdc-settlement)  
- [`../17-strategy-marketplace/marketplace-economics.md`](../17-strategy-marketplace/marketplace-economics.md)  

---

*A paid pipe still pours uncertainty.*
