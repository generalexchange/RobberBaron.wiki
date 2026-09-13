# Case Study: Regime Change

> **Status:** RESEARCH narrative  
> **As of:** documentation pass 2026-09

---

## QUESTION

How should Robber Baron research behave when the data-generating process shifts—volatility, correlation, liquidity, or policy regimes?

---

## DATA

- Long history with candidate regime labels (rules-based or latent)  
- Features that are valid PIT within each period  
- Explicit holdout regimes never used for tuning  

---

## HYPOTHESIS

Models that ignore regime structure will overstate stability. Regime-aware evaluation (even with simple splits) reduces false confidence more than adding parameters alone.

---

## METHOD (PLANNED)

1. Define regime proxies (vol quantiles, rate regimes, etc.) without peeking  
2. Train in regime A; test in regime B deliberately  
3. Compare static model vs regime-conditioned forecasts  
4. Monte Carlo with regime-switching dynamics as sensitivity  

---

## FAILURE MODES

- Fitting HMMs until labels look narratively perfect  
- Using future knowledge to define “crisis dates” for training filters  
- Declaring a new regime every week (overfitting states)  

---

## EVIDENCE STANDARD

Out-of-regime degradation must be reported. A single pooled Sharpe is not evidence of robustness.

---

## CONCLUSION

Regime change is a first-class threat to financial ML. Robber Baron validation should include cross-regime stress as default. See [`../07-financial-machine-learning/regime-detection.md`](../07-financial-machine-learning/regime-detection.md) and [`../05-time-series/regime-models.md`](../05-time-series/regime-models.md).
