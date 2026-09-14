# Case Study: Ornstein–Uhlenbeck Pairs & Cointegration

> **Status:** CONCEPTUAL research narrative  
> **As of:** documentation pass 2026-09  
> **Numbers:** ILLUSTRATIVE / SYNTHETIC — not Robber Baron performance

---

## QUESTION

When Robber Baron evaluates a cointegrated pair trade via an OU residual model, what evidence distinguishes a **stable spread** from a **mined artifact** that fails after costs?

---

## DATA

- **Pair (synthetic):** Stock A / Stock B in same sub-industry, daily prices 2015–2024  
- **Spread construction:** log price ratio \(x_t = \ln P^A_t - \beta P^B_t\) with hedge ratio \(\beta\) from rolling OLS  
- **Frequency:** daily; execution assumed next open (**PLANNED** backtest protocol)  
- **Costs (illustrative):** 5 bps round-trip + half-spread 8 bps

---

## HYPOTHESIS

An OU model on a cointegrated spread yields mean-reversion half-life estimates useful for sizing and exit rules, but **in-sample cointegration tests pass too often** in scanned universes; OOS half-life drift and transaction costs determine economic viability.

---

## FEATURES

| Feature | Role |
|---------|------|
| Spread \(x_t\) | Mean-reversion target |
| \(\Delta x_t\) | OU discrete proxy |
| Rolling ADF / Johansen stats | Cointegration evidence |
| Half-life \(\hat{\tau}_{1/2}\) | Holding period scale |
| Z-score \(z_t = (x_t - \mu)/\sigma\) | Entry/exit signals (research only) |

---

## MODEL

**Continuous OU:**

\[
dx_t = \kappa(\mu - x_t)\,dt + \sigma_x\,dW_t
\]

**Discrete (illustrative estimation):**

\[
x_{t+1} - x_t = a + b x_t + \epsilon_{t+1},\quad \kappa = -\ln(1+b)/\Delta t
\]

**Half-life:** \(\tau_{1/2} = \ln(2)/\kappa\) — synthetic estimate **18 trading days** in-sample.

---

## BASELINE

1. **Buy-and-hold spread** — no timing  
2. **Static threshold on z-score** without OU parametric form  
3. **Random pair** from same sector (null)  
4. **Independent ARIMA on each leg** — ignore cointegration

---

## TRAINING

- **Cointegration screen:** Engle–Granger on 2015–2020; require \(p < 0.05\) (illustrative, with multiple-testing caveat)  
- **OU params:** MLE on 2015–2020 spread; \(\hat{\mu}, \hat{\kappa}, \hat{\sigma}_x\) stored  
- **Hedge ratio:** re-estimated monthly with 252-day window  
- **Universe mining:** 500 pairs scanned — **Bonferroni or FDR required** in real pipeline

---

## VALIDATION

- **Cointegration break tests** on rolling windows  
- **Half-life stability:** compare 2015–2020 vs 2021–2024 estimates  
- **OU residual diagnostics:** autocorrelation, normality (knowing tails are fat)  
- **Purged walk-forward:** no overlap between train signal calibration and test P&amp;L windows

---

## BACKTEST

**Synthetic illustrative strategy:** enter when \(|z_t| > 2\), exit at \(|z_t| < 0.5\), max hold 40 days.

| Period | Gross Sharpe | Net Sharpe (costs) | Trades |
|--------|--------------|---------------------|--------|
| In-sample 2015–2020 | 1.12 | 0.78 | 84 |
| OOS 2021–2024 | 0.31 | −0.08 | 62 |
| Random pair OOS | 0.05 | −0.42 | 71 |

In-sample looks viable; OOS net Sharpe near zero after costs — **typical pairs narrative failure mode**.

---

## OOS

- **Primary OOS:** 2021–2024 with frozen entry rules from training era  
- **Half-life drift:** \(\hat{\tau}_{1/2}\) rises from 18 → 34 days OOS (synthetic) — slower mean reversion  
- **Structural break flag:** Johansen rank drops in Q2 2022 (illustrative regime shift)

---

## MONTE CARLO

- Simulate 10,000 OU paths with IS params; compare to bootstrap resampled spread  
- **Illustrative 60-day P&amp;L 5th percentile:** −4.2% of notional vs bootstrap −6.1% (fat tails understate OU Gaussian risk)  
- Regime-switching MC (high \(\kappa\) / low \(\kappa\)) widens tail losses

---

## RISK

- **Gap risk** on single-name events breaks cointegration  
- **Leverage and margin** on short leg  
- **Capacity:** spreads in mid-cap pairs widen nonlinearly  
- **Multiple testing:** 500 scans → ~25 false cointegrations at 5% (illustrative)

---

## SENSITIVITY

| Knob | Outcome |
|------|---------|
| Entry \(z=2.5\) | Fewer trades; OOS net Sharpe −0.02 → 0.04 (illustrative) |
| Monthly vs weekly \(\beta\) | Turnover ↑; gross Sharpe ↓ |
| Costs +10 bps | Net OOS Sharpe −0.08 → −0.29 |
| Sector-neutral constraint | Reduces false pairs; lowers gross return |

---

## RESULT

**Conceptual finding:** OU modeling clarifies **time scale of mean reversion** and supports honest scenario generation. Economic edge after costs is **fragile** and often absent OOS when pairs are mined. Robber Baron should default to **null-pair baselines** and multiple-testing disclosure.

---

## LIMITATIONS

- OU assumes constant \(\kappa\); spreads are piecewise stationary  
- Discrete trading vs continuous OU optimal stopping mismatch  
- Corporate actions and index rebalances change \(\beta\)  
- Linear cointegration misses nonlinear co-movement

---

## REPRODUCIBILITY

Archive: pair selection universe hash, test statistics, \(\beta\) series, OU MLE logs, cost model, and exact entry/exit rules. See [`../05-time-series/cointegration.md`](05-time-series/cointegration), [`../05-time-series/mean-reversion.md`](05-time-series/mean-reversion).

---

## CONCLUSION

OU on cointegrated spreads is a **research primitive** for relative-value time scales—not a guaranteed arbitrage. Robber Baron must pair it with **break detection, cost models, and mined-universe corrections**. See also [regime-change.md](regime-change).
