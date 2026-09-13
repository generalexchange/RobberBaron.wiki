# Strategy Registry (Marketplace)

> **Status:** RESEARCH / PLANNED. Implementation status: **PLANNED**.  
> **Brand:** Robber Baron  
> **Companions:** [`../15-model-validation/strategy-card-template.md`](../15-model-validation/strategy-card-template.md), [`strategy-lifecycle.md`](17-strategy-marketplace/strategy-lifecycle), [`signal-consumption.md`](17-strategy-marketplace/signal-consumption)

---

## Simple View

The **strategy registry** catalogs strategy cards, evaluation evidence, execution assumption bindings, and consumption modes (definition-only vs signal stream).

---

## Practical View

### Listing requirements (intent)

- Strategy card complete  
- Cost/execution assumption ids visible  
- Tier + disclaimer  
- Linked models/forecasts if any  
- Known failure modes section  

Consumers must see that strategies are **research evaluation objects** unless a separate product explicitly offers execution elsewhere (not Robber Baron-as-broker).

---

## Mathematical View

Strategies \(\pi_{j,v}\) listed with protocol \(P_{j,v}\) and score/tier metadata; incomparability across \(P\) preserved in UX.

---

## Related pages

- [`marketplace-economics.md`](17-strategy-marketplace/marketplace-economics)  
- [`../14-backtesting/execution-assumptions.md`](../14-backtesting/execution-assumptions.md)  

---

*Register the rule and the frictions—together.*
