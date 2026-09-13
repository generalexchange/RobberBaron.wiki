# Descriptive Statistics

> **Status:** RESEARCH knowledge / PLANNED estimators and QC dashboards. No production stats library ships in this repository yet.
>
> Brand: **Robber Baron**. Companions: [`probability.md`](04-statistics/probability), [`distributions.md`](04-statistics/distributions), [`robust-statistics.md`](04-statistics/robust-statistics), [`correlation.md`](04-statistics/correlation), [`../03-market-data/bars.md`](../03-market-data/bars.md).

---

## Simple View

Before you model, you look.

Descriptive statistics are the **honest first glance** at a sample: where it sits, how wide it spreads, whether it is skewed, whether a few points dominate the story. In markets, that glance often reveals:

- Fat tails that make Gaussian intuition lie  
- Asymmetry (crash days vs grind-up days)  
- Regime chunks that refuse a single summary  
- Outliers that are either data errors or the entire economic event  

> **IMPORTANT**
> A mean of daily returns is not a “fair price of risk.” It is a sample functional. Treat it as provisional until protocol, costs, and non-stationarity have been confronted.

Robber Baron’s planned data-quality path starts here: summarize point-in-time series from Floppydisk, flag pathologies, then decide whether a model class is even admissible.

---

## Practical View

### What to compute (minimum battery)

For a univariate series \(x_1,\ldots,x_n\) (e.g., returns, spreads, volumes):

| Family | Examples | Why |
|--------|----------|-----|
| Location | Mean, median, trimmed mean | Central tendency; median resists one blow-up |
| Scale | Std, MAD, IQR | Dispersion; MAD/IQR for heavy tails |
| Shape | Skewness, kurtosis (excess) | Asymmetry and tail weight |
| Order stats | Min/max, quantiles, extremes | Range and tail events |
| Dependence (later) | Autocorr of returns/vol | Time structure—see time-series docs |

**Plots that belong in every research notebook (PLANNED tooling):**

1. Time series of levels and of returns  
2. Histogram / KDE with normal overlay (as *contrast*, not belief)  
3. QQ plot vs Gaussian and vs Student-\(t\)  
4. Rolling mean and rolling scale  
5. Boxplot or violin by regime proxy (vol quintile, day-of-week—carefully)

> **WARNING**
> Annualizing \(\bar{r} \times 252\) and \(\sigma \times \sqrt{252}\) embeds i.i.d.-ish folklore. Cont (2001) and decades of empirics warn that returns are neither independent nor identically distributed. Report annualization formulas explicitly when used.

### Sample hygiene checklist

- [ ] Confirm bar definition and session filters ([`../03-market-data/bars.md`](../03-market-data/bars.md))  
- [ ] Corporate actions / adjustments applied consistently  
- [ ] Survivorship and listing bias acknowledged for cross-sections  
- [ ] Missingness pattern described (MNAR vs intermittent gaps)  
- [ ] Extreme prints checked against microstructure / corporate events  

### Robust companions

When one crash dominates the mean:

- Prefer median + MAD for location/scale dashboards  
- Report trimmed or Winsorized means with the trim fraction stated  
- Always show **both** classical and robust summaries side by side  

See [`robust-statistics.md`](04-statistics/robust-statistics).

---

## Mathematical View

### Empirical measure

Given sample \(x_1,\ldots,x_n\), the empirical distribution puts mass \(1/n\) at each point:

\[
\hat{P}_n = \frac{1}{n}\sum_{i=1}^n \delta_{x_i}.
\]

Any “descriptive statistic” is a functional \(T(\hat{P}_n)\). Population analogues are \(T(P)\).

### Location

Sample mean:

\[
\bar{x}_n = \frac{1}{n}\sum_{i=1}^n x_i = \int x \,d\hat{P}_n(x).
\]

Sample median \(m_n\) minimizes \(\sum_i |x_i - m|\) (with the usual mid-point convention for even \(n\)).

\(\alpha\)-trimmed mean discards the lower and upper \(\alpha\) fractions of order statistics before averaging—less sensitive to extremes than \(\bar{x}_n\), more efficient than the median under light tails (classic robustness literature: Huber; Hampel et al.).

### Scale

Sample variance (unbiased form often used):

\[
s_n^2 = \frac{1}{n-1}\sum_{i=1}^n (x_i - \bar{x}_n)^2, \qquad s_n = \sqrt{s_n^2}.
\]

Median absolute deviation:

\[
\mathrm{MAD}_n = \mathrm{median}_i \big(|x_i - m_n|\big).
\]

Under Gaussianity, \(\mathrm{MAD}/\Phi^{-1}(3/4)\) estimates \(\sigma\); under heavy tails, report MAD itself without forcing a Gaussian conversion.

Interquartile range: \(\mathrm{IQR} = Q_{0.75} - Q_{0.25}\).

### Shape

Sample skewness (one common form):

\[
\hat{\gamma}_1 = \frac{\frac{1}{n}\sum_i (x_i-\bar{x}_n)^3}{s_n^3}.
\]

Sample excess kurtosis:

\[
\hat{\gamma}_2 = \frac{\frac{1}{n}\sum_i (x_i-\bar{x}_n)^4}{s_n^4} - 3.
\]

> **WARNING**
> Fourth-moment estimators are themselves extremely noisy for financial returns. A large \(\hat{\gamma}_2\) is a *clue*, not a precise tail parameter. Prefer extreme-value or threshold methods when tails are the scientific target (separate RESEARCH track).

### Quantiles

The empirical quantile function \(\hat{Q}(p) = \inf\{x: \hat{F}_n(x) \ge p\}\). For VaR-style reporting, state the estimator convention (interpolation among order stats) explicitly—different libraries disagree.

### Multivariate sketches

For vectors, report means, covariance/correlation matrices ([`covariance.md`](04-statistics/covariance), [`correlation.md`](04-statistics/correlation)), and pairwise scatter matrices. Condition numbers of sample covariances explode in high dimension—descriptive honesty includes “this matrix is unstable.”

---

## Financial applications (planned use)

| Use | Role of descriptives |
|-----|----------------------|
| Data QC before modeling | Catch bad ticks, wrong adjustments, silent NaNs |
| Universe screens | Liquidity, volatility floors/ceilings |
| Regime dashboards | Rolling moments as features or monitors—not oracles |
| Risk reporting inputs | Historical quantiles as *baselines* next to model VaR |
| Research notebooks | Mandatory first section before any ML claim |

> **RESEARCH NOTE**
> Rolling skewness/kurtosis as *features* can leak future information if windows are misaligned. Feature construction rules live in [`../07-financial-machine-learning/features.md`](../07-financial-machine-learning/features.md).

---

## Failure modes

1. **Single-number storytelling** — “Sharpe looks fine” while the mean is one outlier.  
2. **Ignoring clock** — mixing overnight and intraday without saying so.  
3. **Survivorship** — describing only names that still exist.  
4. **Non-comparable samples** — comparing raw and log returns casually.  
5. **Over-interpreting kurtosis** — sampling variability swamps the estimate.

---

## Robber Baron use case (PLANNED)

**Intent:** Every research run begins with a descriptive dossier: moments, robust alternatives, QQ plots, rolling summaries, missingness map, linked to Floppydisk dataset version id.

**Not claimed:** Automated “pass/fail alpha gates” based on sample skew alone.

**Implementation status:** **PLANNED**.

---

## Validation of the description itself

Even summaries need protocol:

- Pre-register which moments you will report  
- Freeze sample window before peeking at model scores  
- Compare in-sample descriptives to walk-forward windows for drift ([`../07-financial-machine-learning/feature-drift.md`](../07-financial-machine-learning/feature-drift.md))  

---

## Computational cost

\(O(n)\) for mean/variance; \(O(n\log n)\) for median/quantiles via sort (or linear-time selection). Rolling windows: \(O(n)\) with incremental updates for mean/variance; robust rolling stats cost more. Trivial relative to later Monte Carlo—still worth caching per dataset version.

---

## Related pages

- [`distributions.md`](04-statistics/distributions) — parametric families vs empirical shape  
- [`robust-statistics.md`](04-statistics/robust-statistics) — breakdown points and M-estimators  
- [`hypothesis-testing.md`](04-statistics/hypothesis-testing) — when summaries become tests  
- [`../05-time-series/stationarity.md`](../05-time-series/stationarity.md) — when moments even exist stably  

---

*Look first. Summarize twice—once classically, once robustly. Then model.*
