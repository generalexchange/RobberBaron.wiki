# Statistical Significance

> **Status:** RESEARCH / PLANNED. Implementation status: **PLANNED**.  
> **Brand:** Robber Baron  
> **Companions:** [`statistical-validation.md`](15-model-validation/statistical-validation), [`../04-statistics/hypothesis-testing.md`](../04-statistics/hypothesis-testing.md), [`../07-financial-machine-learning/multiple-testing.md`](../07-financial-machine-learning/multiple-testing.md)

---

## Simple View

**Statistical significance** addresses whether an observed effect is large relative to sampling variability under a stated null—and under dependence and selection realities of financial data.

It is not a trophy and not a profit guarantee.

> **WARNING**
> “p < 0.05” on overlapping returns with snooping is costume jewelry.

---

## Practical View

### Requirements for honest significance

- Pre-registered null and metric  
- Dependence-aware standard errors or resampling  
- Multiplicity adjustment when applicable  
- Effect size + uncertainty, not stars alone  
- Economic companion check  

### What Robber Baron will avoid

- Hard-coding a universal significance threshold as brand gospel  
- Equating significance with tradability  
- Suppressing null results  

> **RESEARCH NOTE**
> Prefer confidence intervals / posterior uncertainty displays when they communicate better than binary significance.

---

## Mathematical View

Test \(H_0: \theta = \theta_0\) with statistic \(T_n\). Under dependence, \(\sqrt{n}\)- asymptotics may need HAC or block bootstrap variance. After selecting among \(M\) models, the distribution of \(T_n\) under selection differs from the single-test case—adjust or haircut.

---

## Robber Baron use case (PLANNED)

**Intent:** Significance modules are optional attachments; economic validation remains mandatory for strategy tiers.

**Implementation status:** **PLANNED**.

---

## Related pages

- [`confidence.md`](15-model-validation/confidence)  
- [`../14-backtesting/data-snooping.md`](../14-backtesting/data-snooping.md)  

---

*Significant is not the same as important—or profitable.*
