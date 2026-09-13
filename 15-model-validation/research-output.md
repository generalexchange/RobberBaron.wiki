# Research Output

> **Status:** RESEARCH / PLANNED. Implementation status: **PLANNED**.  
> **Brand:** Robber Baron  
> **Companions:** [`validation-framework.md`](15-model-validation/validation-framework), [`../00-overview/research-methodology.md`](../00-overview/research-methodology.md), [`../17-strategy-marketplace/`](../17-strategy-marketplace/)

---

## Simple View

A **ResearchResult** (planned artifact) packages hypothesis, protocol, evidence, validation verdict, tier, and provenance into a consumable object for registries and downstream surfaces.

It is the atomic publishable unit of Robber Baron research—not a tweet-sized Sharpe.

---

## Practical View — Conceptual schema

```text
ResearchResult {
  id,
  kind,                    # forecast | strategy | risk_view | ...
  hypothesis_ref,
  protocol_hash,
  data_refs[],             # PIT snapshots
  model_card_ref?,
  strategy_card_ref?,
  experiment_card_ref,
  metrics[],               # with uncertainty
  validation_verdict,
  verification_tier,
  score_ref?,              # versioned, optional
  artifacts[],             # plots, paths summaries (not fake claims)
  provenance,              # code, env, seeds
  disclaimer_ok: true,
  created_at, lineage
}
```

### Downstream rules (intent)

- General.exchange (**EXTERNAL**) consumes ResearchResult, not raw tensors alone  
- Marketplace listing requires minimum tier  
- Demotions propagate  

> **IMPORTANT**
> Shipping a ResearchResult is not shipping a brokerage order. See [`../26-policies/brokerage-boundary.md`](../26-policies/brokerage-boundary.md).

---

## Mathematical View

ResearchResult serializes the claim tuple and evidence \(E\) such that \(\mathcal{P}_v(E)\) is auditable. Recomputation maps \((c,d,s)\mapsto E'\stackrel{?}{=}E\).

---

## Robber Baron use case (PLANNED)

**Intent:** Object store + registry APIs; immutable ids; signed hashes when security model exists.

**Implementation status:** **PLANNED**.

---

## Related pages

- [`../16-research/research-narratives.md`](../16-research/research-narratives.md)  
- [`../01-architecture/adr/ADR-003-general-exchange-downstream.md`](../01-architecture/adr/ADR-003-general-exchange-downstream.md)  

---

*Package the evidence—don’t package a dream.*
