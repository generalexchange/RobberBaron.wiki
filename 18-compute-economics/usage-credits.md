# Usage Credits

> **Status:** RESEARCH / PLANNED. Implementation status: **PLANNED**.  
> **Brand:** Robber Baron  
> **Companions:** [`compute-metering.md`](18-compute-economics/compute-metering), [`usdc-settlement.md`](18-compute-economics/usdc-settlement), [`../17-strategy-marketplace/marketplace-economics.md`](../17-strategy-marketplace/marketplace-economics.md)

---

## Simple View

**Usage credits** are an internal unit of prepaid (or granted) capacity redeemable for metered compute, inference, or signal access—**conceptual ledger**, not implemented.

---

## Practical View

### Lifecycle (intent)

```text
grant/purchase → balance → reserve on job submit → settle on completion → refund remainder policy
```

### Properties

- Double-entry style accounting (**PLANNED**)  
- Expiration policies TBD  
- Separate research sandbox credits vs production inference credits possibly  
- Credits ≠ investment returns  

> **WARNING**
> Do not market credits as “alpha tokens.”

---

## Mathematical View

Balance \(B_{t+1} = B_t + g_t - c(u_t)\) with grants \(g_t\) and cost map \(c\). Invariants: \(B_t \ge 0\) under enforced reserves.

---

## Related pages

- [`compute-pricing.md`](18-compute-economics/compute-pricing)  
- [`../26-policies/security-and-secrets.md`](../26-policies/security-and-secrets.md)  

---

*Credits buy compute—not certainty.*
