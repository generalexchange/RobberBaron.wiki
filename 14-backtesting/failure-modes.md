# Failure Modes — Encyclopedia of Backtest Failures

> **Status:** RESEARCH / PLANNED. Implementation status: **PLANNED**.  
> **Brand:** Robber Baron  
> **Companions:** [`what-can-go-wrong.md`](14-backtesting/what-can-go-wrong), [`backtesting-overview.md`](14-backtesting/backtesting-overview), [`../15-model-validation/verification.md`](../15-model-validation/verification.md)

---

## Simple View

This page catalogs **how backtests fail**—statistically, economically, operationally, and culturally. Use it as a review lens before trusting any equity curve in Robber Baron research.

> **IMPORTANT**
> A failure mode can be present even when the chart looks smooth. Smoothness is not integrity.

Verification of process ≠ guarantee of profit. See [`../15-model-validation/verification.md`](../15-model-validation/verification.md).

---

## Practical View — Catalog

### A. Information & data integrity

| ID | Failure | Symptom | See |
|----|---------|---------|-----|
| A1 | Lookahead / leakage | Unrealistic fill timing, magic same-bar edge | [`lookahead-bias.md`](14-backtesting/lookahead-bias) |
| A2 | Survivorship | Only winners in universe | [`survivorship-bias.md`](14-backtesting/survivorship-bias) |
| A3 | Restatement bias | Fundamentals as-if final | [`../02-floppydisk/point-in-time-data.md`](../02-floppydisk/point-in-time-data.md) |
| A4 | Corporate-action mishandling | Spikes at splits, wrong shares | [`../03-market-data/corporate-actions.md`](../03-market-data/corporate-actions.md) |
| A5 | Timestamp misalignment | TZ/session errors | [`../03-market-data/bars.md`](../03-market-data/bars.md) |
| A6 | Vendor revision drift | History rewrites mid-research | [`../02-floppydisk/data-versioning.md`](../02-floppydisk/data-versioning.md) |
| A7 | Missing delisting returns | Inflated long equity curves | [`survivorship-bias.md`](14-backtesting/survivorship-bias) |
| A8 | Survivorship in options underliers | Chains only for survivors | [`../03-market-data/options.md`](../03-market-data/options.md) |

### B. Execution & market frictions

| ID | Failure | Symptom | See |
|----|---------|---------|-----|
| B1 | Zero-cost fantasy | Edge vanishes at 1–2 bps | [`transaction-costs.md`](14-backtesting/transaction-costs) |
| B2 | Mid-fill omnipotence | Size-insensitive performance | [`slippage.md`](14-backtesting/slippage) |
| B3 | Infinite liquidity | Capacity claims without ADV | [`liquidity.md`](14-backtesting/liquidity) |
| B4 | Latency denial | Intraday signals with instant fills | [`execution-assumptions.md`](14-backtesting/execution-assumptions) |
| B5 | Multi-leg fill fiction | Iron condors always complete at mid | [`execution-model.md`](14-backtesting/execution-model) |
| B6 | Short locate omission | Short alpha without borrow | [`transaction-costs.md`](14-backtesting/transaction-costs) |
| B7 | Auction / halt blindness | Gaps ignored | [`../03-market-data/market-microstructure.md`](../03-market-data/market-microstructure.md) |

### C. Statistical & research process

| ID | Failure | Symptom | See |
|----|---------|---------|-----|
| C1 | Overfitting knobs | Fragile parameter surface | [`overfitting.md`](14-backtesting/overfitting) |
| C2 | Data snooping | Many peeks, one hero chart | [`data-snooping.md`](14-backtesting/data-snooping) |
| C3 | Selection bias | Eras/assets chosen post hoc | [`selection-bias.md`](14-backtesting/selection-bias) |
| C4 | Multiple testing denial | No trial count | [`../07-financial-machine-learning/multiple-testing.md`](../07-financial-machine-learning/multiple-testing.md) |
| C5 | Non-nested WF | Hyperparams fit on test | [`walk-forward.md`](14-backtesting/walk-forward) |
| C6 | Contaminated holdout | Vault opened early | [`out-of-sample.md`](14-backtesting/out-of-sample) |
| C7 | Metric shopping | Switch objectives after seeing data | [`../10-strategies/objective-functions.md`](../10-strategies/objective-functions.md) |
| C8 | Baseline absence | Beats nothing transparent | [`../15-model-validation/baselines.md`](../15-model-validation/baselines.md) |
| C9 | Dependence ignorance | Inflated t-stats on overlapping returns | [`../15-model-validation/statistical-significance.md`](../15-model-validation/statistical-significance.md) |
| C10 | Regime blindness | One regime drives all PnL | [`../07-financial-machine-learning/regime-detection.md`](../07-financial-machine-learning/regime-detection.md) |

### D. Strategy & portfolio construction

| ID | Failure | Symptom | See |
|----|---------|---------|-----|
| D1 | Hidden leverage | Returns without risk capital | [`../12-risk/`](../12-risk/) |
| D2 | Margin fantasy | Options structures ignore margin | [`../09-options/`](../09-options/) |
| D3 | Concentration | Few names explain “edge” | [`../13-portfolio/`](../13-portfolio/) |
| D4 | Turnover explosion | Signal thrash | [`transaction-costs.md`](14-backtesting/transaction-costs) |
| D5 | Path dependence ignored | Stops/exits mis-simulated | [`event-driven-backtesting.md`](14-backtesting/event-driven-backtesting) |
| D6 | Forecast–strategy mismatch | Directional story, vol strategy PnL | [`../10-strategies/ml-to-strategy-selection.md`](../10-strategies/ml-to-strategy-selection.md) |

### E. Implementation & numerics

| ID | Failure | Symptom | See |
|----|---------|---------|-----|
| E1 | Non-determinism | Rerun ≠ prior result | [`../16-research/deterministic-research.md`](../16-research/deterministic-research.md) |
| E2 | Float / aggregation bugs | Silent off-by-one bars | [`../15-model-validation/numerical-accuracy.md`](../15-model-validation/numerical-accuracy.md) |
| E3 | Lookahead in code refs | `shift(-1)` mistakes | [`vectorized-backtesting.md`](14-backtesting/vectorized-backtesting) |
| E4 | Calendar bugs | Weekends/holidays traded | market calendars (**PLANNED**) |
| E5 | Currency / FX omission | Multi-market PnL wrong | [`../03-market-data/fx.md`](../03-market-data/fx.md) |

### F. Cultural & organizational

| ID | Failure | Symptom | See |
|----|---------|---------|-----|
| F1 | Narrative capture | Story overrides null results | [`../15-model-validation/research-integrity.md`](../15-model-validation/research-integrity.md) |
| F2 | Incentive to ship | Badges sold as profit | [`../15-model-validation/verification.md`](../15-model-validation/verification.md) |
| F3 | Silent protocol edits | Same name, different experiment | [`../16-research/research-lineage.md`](../16-research/research-lineage.md) |
| F4 | Overclaiming verification | “Verified” → “will make money” | philosophy |

---

## Mathematical View — Unifying lens

Most failures either:

1. **Corrupt the filtration** (\(\tilde{\mathcal{I}}_t \not\subseteq \mathcal{I}_t\)), or  
2. **Corrupt the measure** (wrong costs/liquidity → wrong law of \(W\)), or  
3. **Corrupt the inference** (selection/multiplicity → wrong uncertainty about \(\Phi\)), or  
4. **Corrupt the claim** (language exceeds evidence).

Robber Baron validation is designed to attack all four (**PLANNED**).

---

## Extended review protocol (PLANNED)

When reviewing a backtest artifact:

1. Reconstruct decision vs fill clocks.  
2. Verify PIT universe and data versions.  
3. Re-run with cost/slippage stress envelope.  
4. Inspect trial ledger and fold recipe.  
5. Compare to pre-registered baselines.  
6. Read claim language against verification tier.  
7. Ask: what would falsify this?

If any step is impossible due to missing metadata, **do not promote**.

---

## Robber Baron use case (PLANNED)

**Intent:** Automated scanners flag A/B/C classes where detectable; F-class requires human process. Failure encyclopedia links from model health and strategy cards.

**Implementation status:** **PLANNED**. No scanners in repo yet.

---

## Related pages

- [`what-can-go-wrong.md`](14-backtesting/what-can-go-wrong)  
- [`../15-model-validation/quantitative-research-checklist.md`](../15-model-validation/quantitative-research-checklist.md)  
- [`../00-overview/philosophy.md`](../00-overview/philosophy.md)  

---

*Catalog the ways to be wrong—then refuse to ship them unlabeled.*
