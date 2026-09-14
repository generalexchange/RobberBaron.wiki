# Case Study: RiskMetrics EWMA VaR

> **Status:** CONCEPTUAL research narrative  
> **As of:** documentation pass 2026-09  
> **Numbers:** ILLUSTRATIVE / SYNTHETIC — not Robber Baron performance

---

## QUESTION

Is a RiskMetrics-style EWMA volatility filter adequate for daily 99% VaR on a multi-asset portfolio—or does Robber Baron need richer tails, horizons, and validation before any risk number is trusted?

---

## DATA

- **Portfolio (synthetic):** 60% SPY / 25% TLT / 15% GLD, daily returns 2010–2024  
- **Risk horizon:** 1-day VaR at 99% confidence  
- **Decay:** \(\lambda = 0.94\) (RiskMetrics daily standard)  
- **Benchmark series:** S&amp;P 500 drawdown periods 2020, 2022 included

---

## HYPOTHESIS

EWMA VaR reacts faster than rolling historical simulation to vol spikes but **understates clustered tail events** unless supplemented with backtesting, ES, and stress overlays.

---

## FEATURES

| Feature | Role |
|---------|------|
| EWMA variance \(\sigma_t^2\) | Vol filter |
| Portfolio weights \(\mathbf{w}\) | Exposure |
| Return covariance (optional) | Multi-asset scaling |
| Z-score multiplier \(z_{0.99}\) | Gaussian quantile (2.326) |
| Regime flag (optional) | Stress multiplier |

---

## MODEL

**EWMA update:**

\[
\sigma_t^2 = \lambda \sigma_{t-1}^2 + (1-\lambda) r_{t-1}^2
\]

**Parametric VaR (illustrative):**

\[
\mathrm{VaR}_{0.99,t} = z_{0.99}\,\sigma_{t}^{\mathrm{port}}
\]

with \(\sigma_t^{\mathrm{port}} = \sqrt{\mathbf{w}^\top \boldsymbol{\Sigma}_t \mathbf{w}}\) and \(\boldsymbol{\Sigma}_t\) from EWMA variances/correlations.

---

## BASELINE

1. **252-day historical simulation VaR** — rolling window  
2. **GARCH(1,1) VaR** — parametric with GARCH vol  
3. **Equal-weighted vol** — no decay  
4. **Unconditional normal** — full-sample \(\sigma\)

---

## TRAINING

- **Warm-up:** 252 days to initialize \(\sigma_0\)  
- **Correlation:** EWMA on pairwise covariances with same \(\lambda\) (simplified RiskMetrics)  
- **No refit** of \(\lambda\) on OOS breach series (avoid meta-overfit)

---

## VALIDATION

- **Kupiec POF test** on VaR exceptions (99% → expect ~1% breaches)  
- **Christoffersen independence** on breach clustering  
- **Traffic-light zone** (Basel-style, illustrative)  
- **Compare ES** on breach days

---

## BACKTEST

**VaR backtest (synthetic, 3,528 days):**

| Model | Exception rate | Kupiec \(p\)-value | Avg breach loss |
|-------|----------------|---------------------|-----------------|
| Unconditional normal | 3.2% | 0.001 | −2.8% |
| HistSim 252d | 1.4% | 0.08 | −2.1% |
| GARCH | 1.1% | 0.31 | −1.9% |
| EWMA \(\lambda=0.94\) | 1.6% | 0.04 | −2.3% |
| EWMA + stress mult 1.15 | 1.0% | 0.52 | −2.0% |

EWMA is responsive but slightly **over-breaches** at 99% in this synthetic run; stress multiplier restores coverage.

---

## OOS

- **OOS block:** 2022-01-01 → 2024-06-30  
- **Exception rate EWMA:** 1.8% OOS vs 1.4% IS — mild degradation  
- **Clustering:** Christoffersen rejects independence (\(p = 0.02\) illustrative) — breaches bunch in vol regimes

---

## MONTE CARLO

- Simulate 10,000 Gaussian days with EWMA vol path bootstrapped  
- **Illustrative 99% VaR band:** 2.1%–3.4% of portfolio notional  
- **Fat-tail MC (t, df=5):** same EWMA scale → breach rate rises to 2.4% — Gaussian quantile inadequate

---

## RISK

- **Model risk:** wrong tail shape  
- **Correlation breakdown** in crises — EWMA corr lags  
- **Horizon scaling** \(\sqrt{h}\) invalid under jumps  
- **Reporting lag** if vol filter uses stale prices

---

## SENSITIVITY

| Knob | Breach rate (illustrative) |
|------|----------------------------|
| \(\lambda = 0.97\) | 1.9% (slower reaction) |
| \(\lambda = 0.90\) | 1.3% (noisier, more reactive) |
| 95% vs 99% VaR | Exception rates scale but clustering persists |
| Replace Gaussian with t-residuals | 99% exception rate → 1.1% |

---

## RESULT

**Conceptual finding:** EWMA VaR is a **baseline risk filter**—fast, interpretable, easy to audit—not a complete tail model. Robber Baron should ship EWMA alongside historical sim and require **exception backtests** on every published VaR.

---

## LIMITATIONS

- Gaussian assumption ignores skew and kurtosis  
- Single \(\lambda\) for all assets is crude  
- Does not produce coherent ES without additional assumptions  
- Intraday risk invisible to daily filter

---

## REPRODUCIBILITY

Log: \(\lambda\), warm-up length, correlation estimator, portfolio weights as-of, and exception dates. See [`../12-risk/var.md`](12-risk/var), [`../09-options/volatility.md`](09-options/volatility) (EWMA section).

---

## CONCLUSION

RiskMetrics EWMA belongs in Robber Baron as the **simplest time-varying vol VaR baseline**. Pair with ES, stress tests, and fat-tail diagnostics. Never present VaR without backtest coverage metrics.
