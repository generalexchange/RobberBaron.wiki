# Quantitative Research Checklist

> **Status:** RESEARCH / PLANNED. Implementation status: **PLANNED** (automation later).  
> **Brand:** Robber Baron  
> **Companions:** [`experiment-card-template.md`](15-model-validation/experiment-card-template), [`../14-backtesting/what-can-go-wrong.md`](../14-backtesting/what-can-go-wrong.md), [`verification-tests.md`](15-model-validation/verification-tests)

---

## Simple View

Pre-submit checklist for any Robber Baron research result claiming more than “exploratory.”

> **IMPORTANT**
> Checking boxes is necessary hygiene—not a profitability certificate.

---

## Practical View

### Hypothesis & design

- [ ] Falsifier written  
- [ ] Non-goals written  
- [ ] Primary metric pre-declared  
- [ ] Baselines chosen  
- [ ] Compute / trial budget set  

### Data

- [ ] Snapshot / PIT ids recorded  
- [ ] Universe rule is time-safe  
- [ ] Corporate-action policy known  
- [ ] No obvious leakage in features  

### Evaluation

- [ ] Time-respecting splits / walk-forward  
- [ ] Nested selection if tuning  
- [ ] Cost model named + stressed  
- [ ] Execution assumptions named  
- [ ] Uncertainty reported  

### Integrity

- [ ] Trial count honest  
- [ ] Holdout discipline kept  
- [ ] Nulls / failures noted  
- [ ] Claim language matches tier  
- [ ] Disclaimer attached  

### Archive

- [ ] Code/config/data/seed refs  
- [ ] Cards completed  
- [ ] Repro smoke attempted  

---

## Mathematical View

Checklist approximates the support of policy \(\mathcal{P}_v\): missing items ⇒ \(T\) capped.

---

## Related pages

- [`validation-framework.md`](15-model-validation/validation-framework)  
- [`../16-research/research-workflow.md`](../16-research/research-workflow.md)  

---

*If you cannot check it, you cannot claim it.*
