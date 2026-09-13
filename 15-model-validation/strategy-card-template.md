# Strategy Card Template

> **Status:** RESEARCH / PLANNED. Template for future artifacts. Implementation status: **PLANNED**.  
> **Brand:** Robber Baron  
> **Companions:** [`model-card-template.md`](15-model-validation/model-card-template), [`strategy-score.md`](15-model-validation/strategy-score), [`../10-strategies/strategy-engine.md`](../10-strategies/strategy-engine.md)

---

## Simple View

A **strategy card** documents a decision rule, its forecast bindings, execution/cost assumptions, validation evidence, and explicit non-claims.

---

## Practical View — Template fields

```text
# Strategy Card — {name}

## Identity
- strategy_id / version
- verification_tier
- linked_model_ids / forecast_ids
- owners / reviewers

## Economic idea
- intuition (falsifiable)
- non-goals

## Construction
- legs / weights / rules
- entry / exit / rolls
- constraints (leverage, margin, liquidity)

## Execution & costs
- assumption_set_id
- execution_model tier (A–D)
- cost_model_id
- capacity notes (methodology—not fake max AUM)

## Evaluation protocol
- backtest engine type
- walk-forward / OOS refs
- primary objective Φ
- baselines

## Evidence
- net metrics under cost stress envelope
- risk / drawdown / tail summaries
- robustness / stress panels
- trial_count / search budget

## Score
- strategy_score version + components (if any)
- # NOT a promise of future returns

## Risks & failure modes
- known breakage conditions
- links to failure-modes encyclopedia

## Provenance
- experiment_ids, commits, data snapshots

## Disclaimer
- verification ≠ profitability
```

> **WARNING**
> Do not leave execution assumptions blank for VALIDATED+ tiers.

---

## Related pages

- [`../14-backtesting/execution-assumptions.md`](../14-backtesting/execution-assumptions.md)  
- [`../17-strategy-marketplace/strategy-registry.md`](../17-strategy-marketplace/strategy-registry.md)  
- [`economic-validation.md`](15-model-validation/economic-validation)  

---

*Strategies are protocols with payoffs—not brand mascots.*
