# Hypothesis Testing

> **Status:** RESEARCH / PLANNED statistical decision battery for research results. No automated test harness ships yet.
>
> Brand: **Robber Baron**. Companions: [`confidence-intervals.md`](04-statistics/confidence-intervals), [`resampling.md`](04-statistics/resampling), [`../07-financial-machine-learning/multiple-testing.md`](../07-financial-machine-learning/multiple-testing.md), [`../00-overview/research-methodology.md`](../00-overview/research-methodology.md).

---

## Simple View

A hypothesis test is a **rule for saying “odd under \(H_0\)”** with controlled false-alarm behavior—under assumptions. It is not a stamp of scientific truth, and it is catastrophically easy to abuse when you test a hundred strategies and report the one with \(p<0.05\).

> **WARNING**
> In finance, “significant alpha” often means “we searched hard and got lucky under dependent trials.” See multiple testing and deflated Sharpe discussions in the financial ML literature (Bailey, López de Prado, and related work—cite conceptually; do not treat any single paper as scripture).

---

## Practical View

### Anatomy of a test

| Piece | Meaning |
|-------|---------|
| \(H_0\) | Null — often “no effect / no edge / fair game” |
| \(H_1\) | Alternative — what you hope or fear |
| Test statistic \(T\) | Summary of data |
| Rejection region | Values of \(T\) counted as evidence against \(H_0\) |
| Type I error \(\alpha\) | Reject \(H_0\) when true |
| Type II error \(\beta\) | Fail to reject when \(H_1\) true |
| Power \(1-\beta\) | Sensitivity |

### Practical finance tests (examples of *questions*, not a claim of implemented suite)

- Mean return ≠ 0 (noisy; economically tiny effects)  
- Two methods have equal predictive log-score (Diebold–Mariano style comparisons—handle dependence)  
- Residual autocorrelation after a model  
- Structural break / parameter stability  

### Protocol requirements (PLANNED)

- Pre-register primary test before large search  
- Correct for multiple comparisons when exploring  
- Prefer economic significance + robustness over lone asterisks  
- Use time-series appropriate nulls (block bootstrap, HAC)  

---

## Mathematical View

### Neyman–Pearson sketch

For simple \(H_0: P=P_0\) vs \(H_1: P=P_1\), likelihood ratio tests are most powerful at fixed \(\alpha\) (Neyman–Pearson lemma). Real problems are composite → Uniformly Most Powerful tests exist only sometimes; otherwise use GLR, score, Wald procedures.

### \(p\)-values

A \(p\)-value is \(\sup_{\theta\in\Theta_0} P_\theta(T \ge T_{\mathrm{obs}})\) (for right-tailed tests)—the smallest \(\alpha\) at which one would reject, under the model.

**Misreadings to ban in Robber Baron docs:**

- “\(p\) is the probability \(H_0\) is true”  
- “\(1-p\) is the probability our strategy works”  

### Asymptotic tests

Wald / score / LR tests rely on regularity and asymptotics. With heavy tails, dependence, and small effective samples, asymptotics lie. Prefer resampling ([`resampling.md`](04-statistics/resampling), [`bootstrap.md`](04-statistics/bootstrap)) with dependence-aware blocks.

### Equivalence and TOST

Sometimes the scientific claim is “methods differ by less than \(\delta\).” Two one-sided tests (TOST) formalize equivalence—useful when claiming a complex model is *not worse* than a baseline by much.

---

## Strengths

- Forces explicit nulls  
- Communicates error-rate discipline when used once, honestly  
- Connects to confidence sets duality  

## Weaknesses

- Silent multiple testing  
- Economic vs statistical significance gap  
- Fragile under dependence / non-stationarity  
- Binary reject/retain impoverishes uncertainty relative to full predictive comparison  

---

## Financial applications

- Integrity tests on residuals and labels  
- Baseline horse-races with DM-type statistics  
- QC: “is this feed’s midprice martingale under no-arb microstructure nulls?” (subtle)  
- Research gatekeeping—not trade triggers  

---

## Failure modes

1. Data snooping → selectively reported \(p\).  
2. Using i.i.d. \(t\)-tests on overlapping returns.  
3. Peeking at \(p\) to choose specifications (researcher degrees of freedom).  
4. Tiny \(p\), tiny edge, huge costs ignored.  

---

## Validation / interpretation / cost

Interpret rejections as “model \(H_0\) strained by data under assumptions,” not “print money.” Computational cost of classical tests is low; honest null distribution via block bootstrap can be moderate.

---

## Robber Baron use case (PLANNED)

**Intent:** Research results attach a pre-registered primary hypothesis, family-wise error policy, and raw catalog of all tested variants for audit.

**Implementation status:** **PLANNED**.

---

## Related pages

- [`confidence-intervals.md`](04-statistics/confidence-intervals)  
- [`../07-financial-machine-learning/overfitting.md`](../07-financial-machine-learning/overfitting.md)  
- [`../07-financial-machine-learning/multiple-testing.md`](../07-financial-machine-learning/multiple-testing.md)  

---

*Test little. Pre-register much. Correct always when you explore.*
