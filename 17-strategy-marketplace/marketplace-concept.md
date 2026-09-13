# Marketplace Concept

> **Status:** RESEARCH / PLANNED. Implementation status: **PLANNED**.  
> **Brand:** Robber Baron  
> **Companions:** [`marketplace-economics.md`](17-strategy-marketplace/marketplace-economics), [`verification.md`](17-strategy-marketplace/verification), [`../16-research/research-disclaimer.md`](../16-research/research-disclaimer.md)

---

## Simple View

The **Robber Baron strategy/model marketplace** (planned) is a venue to publish, discover, license, and consume research artifacts—forecasts, signals, strategy definitions—under verification tiers and health status.

It is **not**:

- A broker-dealer  
- A custodial exchange for cash equities  
- A guarantee of investment performance  
- A substitute for Floppydisk data licensing  

Downstream UX may live in General.exchange (**EXTERNAL**); Robber Baron owns quant artifact integrity.

> **IMPORTANT**
> Listing ≠ endorsement of profitability. Tier badges measure evidence/process.

---

## Practical View

### Primary objects

| Object | Consumer gets |
|--------|---------------|
| Model | Inference API / weights policy per license |
| Strategy | Rules + evaluation cards + optional signals |
| Signal stream | Time-stamped outputs under SLA class |
| ResearchResult | Full evidence package |

### Trust surfaces

- Verification tier  
- Health  
- Auditability  
- Disclaimer adjacency  
- Creator reputation (careful design—no fake scores)

```mermaid
flowchart LR
  Creator[Creator research] --> Reg[Registries]
  Reg --> Val[Validation / tiers]
  Val --> List[Listings]
  List --> Cons[Consumers]
  Cons --> Settle[Settlement / credits PLANNED]
```

---

## Mathematical View

A listing is a tuple \((A, T, H, L, \pi_{\mathrm{price}})\) artifact, tier, health, license, price schedule. Consumer utility is not modeled as guaranteed \(\mathbb{E}[r]>0\).

---

## Related pages

- [`creator-economy.md`](17-strategy-marketplace/creator-economy)  
- [`../26-policies/brokerage-boundary.md`](../26-policies/brokerage-boundary.md)  

---

*Sell access to artifacts—never sell destiny.*
