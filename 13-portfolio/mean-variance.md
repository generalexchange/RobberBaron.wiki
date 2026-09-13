# Mean-Variance Optimization

> **Status:** RESEARCH / PLANNED  
> **Brand:** Robber Baron

---

## Simple View

**Mean-variance (Markowitz)** optimizes expected return versus variance of portfolio returns. It is foundational—and famously fragile to input estimates. Options and fat tails strain the variance lens.

---

## Practical View

\[
\max_w\; w^\top\mu - \frac{\lambda}{2} w^\top\Sigma w
\quad\mathrm{s.t.}\quad \text{constraints}.
\]

Problems: \(\mu\) estimation error dominates; \(\Sigma\) unstable; variance treats upside/downside symmetrically; nonlinear options P&amp;L not elliptical.

> **RESEARCH NOTE**
> Use mean-variance as a **baseline comparator**, not as Robber Baron’s sole construction engine.

---

## Mathematical View

Efficient frontier from quadratic programs when \(\Sigma\succ 0\). Black–Litterman and shrinkage estimators attempt to tame \(\mu,\Sigma\)—still research choices with assumptions.

---

## Related

- [optimization.md](13-portfolio/optimization)  
- [risk-parity.md](13-portfolio/risk-parity)  
- [../12-risk/performance-ratios.md](../12-risk/performance-ratios.md)  
