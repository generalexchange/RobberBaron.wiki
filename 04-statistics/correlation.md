# Correlation

> **Status:** RESEARCH / PLANNED dependence summaries in research QC and risk views. Not a live correlation service in this repo.
>
> Brand: **Robber Baron**. Companions: [`covariance.md`](04-statistics/covariance), [`descriptive-statistics.md`](04-statistics/descriptive-statistics), [`regression.md`](04-statistics/regression), [`../05-time-series/cointegration.md`](../05-time-series/cointegration.md).

---

## Simple View

Correlation answers a narrow question: **how do two variables co-move linearly after scaling?** It does not mean causation, shared news, stable hedging ratios, or “these assets are substitutes.”

Pearson correlation is famous because it is simple—and infamous in finance because relationships bend, break in crises, and refuse to stay put.

> **WARNING**
> Crisis correlation spikes. Diversification measured in calm samples evaporates when you need it. Rolling correlations are descriptive monitors, not promises.

---

## Practical View

### Flavors

| Measure | Captures | Weak on |
|---------|----------|---------|
| Pearson \(\rho\) | Linear association | Outliers, nonlinearity |
| Spearman | Monotone association | Interpretability of magnitude |
| Kendall \(\tau\) | Concordance of pairs | Computational cost \(O(n^2)\) naive |
| Distance correlation | Dependence beyond linear | Interpretation / thresholds |
| Tail dependence (EVT/copula) | Joint extremes | Data hunger |

### Practical checklist

- Plot scatter before quoting \(\hat\rho\)  
- Report rolling windows with window length justified  
- For returns, state whether you used raw, rank, or vol-standardized series  
- For portfolios, prefer full covariance thinking ([`covariance.md`](04-statistics/covariance))  

### Spurious correlation

Two independent integrated series can show large sample correlation (classical econometrics warning). Difference or use returns; for levels relationships consider cointegration carefully.

---

## Mathematical View

### Pearson

\[
\rho(X,Y)=\frac{\mathrm{Cov}(X,Y)}{\sqrt{\mathrm{Var}(X)\mathrm{Var}(Y)}} \in [-1,1]
\]

when second moments exist. Sample analogue replaces moments by sample moments.

### Properties

- Invariant to positive affine transforms of each margin separately (for Pearson, location-scale).  
- \(\rho=0\) does **not** imply independence except under joint normality (or other special cases).  
- Estimation error: \(\mathrm{Var}(\hat\rho)\) is large near \(\pm 1\) and with small \(n\); Fisher \(z\) transform is a classical tool for i.i.d. Gaussian pairs—dependence complicates inference.

### Correlation vs regression \(\beta\)

\[
\beta_{Y\sim X}=\rho\frac{\sigma_Y}{\sigma_X}.
\]

Hedging ratios need \(\beta\), not \(\rho\) alone—and even \(\beta\) can be unstable.

### Matrix view

Correlation matrix \(R = D^{-1/2}\Sigma D^{-1/2}\) with \(D=\mathrm{diag}(\Sigma)\). High-dimensional \(R\) is noisy; shrinkage / factor structures (RESEARCH) beat raw sample \(R\) for many portfolio tasks.

---

## Financial applications

- Diversification diagnostics  
- Feature redundancy screens before ML  
- Pair trading *exploration* (then graduate to cointegration / state-space)  
- Stress: correlate residuals across names in Monte Carlo  

---

## Failure modes

1. Hedging with historical \(\rho\) through a regime break.  
2. Correlating overlapping cumulative returns.  
3. Mixing different clocks (daily vs weekly) silently.  
4. Interpreting \(\rho\) as probability of co-movement in sign.  

---

## Robber Baron use case (PLANNED)

**Intent:** Research QC panels show Pearson + rank correlations, rolling heatmaps, and condition numbers; portfolio research refuses raw sample \(R\) in high dimension without shrinkage policy.

**Implementation status:** **PLANNED**.

---

## Related pages

- [`covariance.md`](04-statistics/covariance)  
- [`../05-time-series/cointegration.md`](../05-time-series/cointegration.md)  
- [`../07-financial-machine-learning/features.md`](../07-financial-machine-learning/features.md)  

---

*Co-movement is not destiny. Measure it several ways; trust it none blindly.*
