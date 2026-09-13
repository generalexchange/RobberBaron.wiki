# Marketplace Economics

> **Status:** RESEARCH / PLANNED. Implementation status: **PLANNED**.  
> **Brand:** Robber Baron  
> **Companions:** [`creator-economy.md`](17-strategy-marketplace/creator-economy), [`../18-compute-economics/`](../18-compute-economics/), [`licensing.md`](17-strategy-marketplace/licensing)

---

## Simple View

Marketplace economics covers how value moves among creators, consumers, and the platform: listings, subscriptions, metered inference, signal fees, and compute credits—**conceptually only** today.

> **IMPORTANT**
> No live prices, fee percentages, or revenue figures are asserted in this repository. Anything numeric later must be policy-versioned—not invented in encyclopedia docs as fact.

---

## Practical View — Value channels (intent)

| Channel | Who pays for what |
|---------|-------------------|
| Artifact license | Access rights |
| Signal subscription | Ongoing stream |
| Inference meter | Per-call / per-token-style compute |
| Compute credits | Bundled research jobs |
| Platform fee | Facilitation (**TBD**) |

Settlement may eventually involve USDC rails as a **settlement layer**—not as the numerical engine. See [`../18-compute-economics/usdc-settlement.md`](../18-compute-economics/usdc-settlement.md).

### Non-goals

- Pricing “guaranteed alpha”  
- Hiding fees inside fake performance  

---

## Mathematical View

Let price schedule \(\pi\) map SKUs to invoices. Platform designs \(\pi\) subject to incentive constraints in [`creator-economy.md`](17-strategy-marketplace/creator-economy). Economic viability ≠ statistical validation.

---

## Related pages

- [`../18-compute-economics/usage-credits.md`](../18-compute-economics/usage-credits.md)  
- [`verification.md`](17-strategy-marketplace/verification)  

---

*Price access to computation and rights—not fantasies of return.*
