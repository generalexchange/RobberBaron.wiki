# Case Study: Model Validation

> **Status:** RESEARCH narrative  
> **As of:** documentation pass 2026-09

---

## QUESTION

What validation discipline separates a Robber Baron research result from an overfit demo?

---

## DATA

- Locked experiment config  
- Walk-forward folds with purge/embargo as needed  
- Baselines and null models  
- Calibration and drift monitors  

---

## HYPOTHESIS

Validation is not a single holdout accuracy number. It is a **bundle**: temporal integrity, baselines, calibration, stability, and downstream utility under costs.

---

## METHOD (PLANNED)

1. Pre-register metrics and splits  
2. Run walk-forward (ADR-010)  
3. Apply purged CV when labels overlap (López de Prado methodological ideas—cite, don’t copy text)  
4. Test calibration of probabilistic forecasts  
5. Package a validation report inside `ResearchResult`  

---

## FAILURE MODES

- Peeking at test until it looks good  
- Changing labels after seeing results  
- Multiple testing across hundreds of tickers without correction/disclosure  
- Validating only in calm regimes  

---

## EVIDENCE STANDARD

A validated result must be reproducible from config + data as-of + code hash. If any piece is missing, status is exploratory—not shippable research.

---

## CONCLUSION

Model validation is a product feature of Robber Baron, not an academic afterthought. See [`../15-model-validation/`](../15-model-validation/) and [`../07-financial-machine-learning/walk-forward-validation.md`](../07-financial-machine-learning/walk-forward-validation.md).
