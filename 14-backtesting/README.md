# Backtesting Documentation Index

**Section:** `docs/14-backtesting/`  
**Product:** Robber Baron  
**Audience:** Researchers designing (or reviewing) historical simulation protocols for forecasts and strategies.

> **Status:** RESEARCH / PLANNED. No backtesting engine code exists in this repository yet.  
> **Brand:** Robber Baron  
> **Companions:** [`../07-financial-machine-learning/walk-forward-validation.md`](07-financial-machine-learning/walk-forward-validation), [`../15-model-validation/`](15-model-validation/), [`../00-overview/philosophy.md`](00-overview/philosophy)

---

## Purpose

Backtesting in Robber Baron is **historical simulation under an explicit protocol**. It answers: *What would this decision rule have done under these assumptions on this sample?* It does **not** answer: *Will this make money next year?*

> **IMPORTANT**
> A beautiful equity curve is a claim about the past under assumptions—not a certificate of future profitability. Verification of process integrity is not verification of edge.

---

## Document Map

| Document | Role |
|----------|------|
| [backtesting-overview.md](backtesting-overview) | Immersive intro: what a backtest is and is not |
| [event-driven-backtesting.md](event-driven-backtesting) | Clock-by-clock, order/fill simulation |
| [vectorized-backtesting.md](vectorized-backtesting) | Array-oriented historical evaluation |
| [transaction-costs.md](transaction-costs) | Fees, spreads, borrow, financing |
| [slippage.md](slippage) | Adverse price movement at execution |
| [liquidity.md](liquidity) | Capacity, depth, and fill feasibility |
| [execution-assumptions.md](execution-assumptions) | Declaring what you pretend about fills |
| [execution-model.md](execution-model) | Formal fill models for research |
| [lookahead-bias.md](lookahead-bias) | Using information not yet knowable |
| [survivorship-bias.md](survivorship-bias) | Studying only survivors |
| [selection-bias.md](selection-bias) | Choosing winners after the fact |
| [data-snooping.md](data-snooping) | Repeated testing without multiplicity control |
| [backtest-overfitting-overview.md](backtest-overfitting-overview) | §49 toolkit: unified overfitting control map |
| [whites-reality-check.md](whites-reality-check) | White (2000) bootstrap Reality Check |
| [hansen-spa-test.md](hansen-spa-test) | Hansen Superior Predictive Ability test |
| [probability-of-backtest-overfitting.md](probability-of-backtest-overfitting) | Bailey / López de Prado PBO (conceptual) |
| [deflated-sharpe-ratio.md](deflated-sharpe-ratio) | Deflated Sharpe / trial-count haircut |
| [overfitting.md](overfitting) | Fitting noise and calling it strategy |
| [walk-forward.md](walk-forward) | Rolling train/test discipline |
| [out-of-sample.md](out-of-sample) | Holdout eras and sealed evaluation |
| [failure-modes.md](failure-modes) | Encyclopedia of backtest failures |
| [what-can-go-wrong.md](what-can-go-wrong) | Operator checklist of common traps |

---

## Signature Principle

```text
Backtest = Protocol × Data × Assumptions × Decision rule
```

Change any factor and the equity curve is a different experiment. Robber Baron will treat protocol identity as first-class (**PLANNED**).

---

## Related

- [`../15-model-validation/verification.md`](15-model-validation/verification) — tiers; verification ≠ profit  
- [`../16-research/research-workflow.md`](16-research/research-workflow)  
- [`../01-architecture/adr/ADR-010-walk-forward-validation.md`](01-architecture/adr/ADR-010-walk-forward-validation)  
- [`../12-risk/`](12-risk/)  

---

*Robber Baron backtesting — simulate history honestly, or do not call it research.*
