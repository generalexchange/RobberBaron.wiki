# Statistics Literature

> **Status:** RESEARCH survey  
> **As of:** documentation pass 2026-09

---

## Probability & inference foundations

Classical mathematical statistics TEXTBOOKS (Casella & Berger; Lehmann & Romano) underwrite hypothesis testing, sufficiency, and decision theory language used across Robber Baron validation docs. **Quality:** TEXTBOOK.

Bayesian TEXTBOOKS (Gelman et al., *Bayesian Data Analysis*) inform hierarchical priors and uncertainty communication—useful when blending views (cf. Black–Litterman practitioner lineage).

---

## Econometrics anchors

| Citation | Quality | Use |
|----------|---------|-----|
| Engle (1982) ARCH | PRIMARY | Vol clustering |
| Bollerslev (1986) GARCH | PRIMARY | Workhorse vol models |
| Hamilton (1989) regime-switching | PRIMARY | Discrete regimes |
| Granger causality literature | PEER-REVIEWED lineage | Caution: predictive ≠ causal |
| Newey–West / HAC covariance | PEER-REVIEWED | Serial correlation robust SE |

Hamilton’s *Time Series Analysis* and Tsay’s financial TS TEXTBOOKS translate these into applied practice.

---

## Resampling & robust stats

Bootstrap literature (Efron; Efron & Tibshirani) supports confidence intervals on nonstandard stats—relevant to backtest metrics that lack tidy asymptotics. Robust statistics (Huber; Hampel) caution mean/variance fragility under fat tails.

---

## Multiple testing

Benjamini–Hochberg FDR and related PEER-REVIEWED work matter when scanning many tickers/features. Financial ML literature (López de Prado book themes; Harvey, Liu, Zhu critiques of backtests) connects this to “false strategies.”

---

## Robber Baron takeaway

Statistics literature justifies **probabilistic forecasts, calibration, and honest errors**—not a single magical significance star on a backtest.
