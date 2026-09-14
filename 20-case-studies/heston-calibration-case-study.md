# Case Study: Heston Stochastic Volatility Calibration

> **Status:** CONCEPTUAL research narrative  
> **As of:** documentation pass 2026-09  
> **Numbers:** ILLUSTRATIVE / SYNTHETIC — not Robber Baron performance

---

## QUESTION

When Robber Baron calibrates a Heston model to an equity index options surface, what does “good fit” mean—and what must not be claimed about physical-measure forecasting or strategy edge?

---

## DATA

- **Underlying (synthetic):** SPX spot \(S_0 = 5,200\)  
- **Options chain (synthetic):** 8 expiries (7–180 DTE), 15 strikes per expiry (70%–130% moneyness)  
- **Market inputs:** mid IVs, bid-ask widths, rates curve (SOFR + basis, illustrative)  
- **Reference:** Heston (1993) characteristic-function pricing; FFT/COS implementation (**PLANNED** in Robber Baron)

---

## HYPOTHESIS

A Heston calibration that minimizes weighted IV error can achieve sub-1 vol-point RMSE on liquid strikes while remaining **economically ambiguous** as a generator of future realized volatility or P&amp;L for short-premium strategies.

---

## FEATURES

| Feature | Use |
|---------|-----|
| Log-moneyness \(k = \ln(K/S)\) | Strike coordinate |
| Time to expiry \(\tau\) | Calendar |
| Market IV \(\sigma^{\mathrm{mkt}}(k,\tau)\) | Calibration target |
| Bid-ask half-width | Weighting / robust loss |
| Feller condition indicator | \(2\kappa\theta > \xi^2\) feasibility flag |

---

## MODEL

**Heston SDE (risk-neutral, illustrative):**

\[
dS_t = r S_t\,dt + \sqrt{v_t}\,S_t\,dW^S_t,\quad
dv_t = \kappa(\theta - v_t)\,dt + \xi\sqrt{v_t}\,dW^v_t,\quad
\rho = \mathrm{Corr}(dW^S, dW^v)
\]

**Parameters:** \(\{v_0, \kappa, \theta, \xi, \rho\}\) — five-dimensional calibration vector.

---

## BASELINE

1. **Flat vol BSM** — single \(\sigma\) minimizing ATM RMSE  
2. **SVI parameterization** — arbitrage-aware surface fit without Heston dynamics  
3. **Previous-day Heston** — warm-start parameters as persistence baseline

---

## TRAINING

- **Objective (illustrative):** weighted sum of squared IV errors  
  \[
  \mathcal{L} = \sum_{i} w_i \left(\sigma^{\mathrm{model}}_i - \sigma^{\mathrm{mkt}}_i\right)^2
  \]
  with \(w_i \propto 1/\mathrm{spread}_i\) capped at 95th percentile  
- **Optimizer:** Levenberg–Marquardt with box constraints (e.g., \(\kappa \in [0.5, 5]\), \(\xi \in [0.1, 1.5]\), \(\rho \in [-0.99, 0]\))  
- **Synthetic calibrated params:** \(v_0=0.048\), \(\kappa=1.8\), \(\theta=0.041\), \(\xi=0.65\), \(\rho=-0.72\)

---

## VALIDATION

- **Static fit:** RMSE, max error by wing and expiry bucket  
- **Arbitrage checks:** butterfly and calendar spread violations under fitted surface  
- **Parameter stability:** day-over-day parameter jumps flagged if \(\|\Delta\boldsymbol{\theta}\|_2 > \) threshold  
- **Independent pricer cross-check** (QuantLib-class reference, **EXTERNAL**)

---

## BACKTEST

*Not a strategy backtest.* This study backtests **surface fit quality** across 60 synthetic end-of-day surfaces:

| Metric | Flat BSM | SVI | Heston |
|--------|----------|-----|--------|
| IV RMSE (vol pts) | 2.84 | 0.62 | 0.71 |
| Wing max error | 5.1 | 1.2 | 1.4 |
| Calendar arb flags | 3 / 60 | 0 / 60 | 1 / 60 |
| Calib time (ms, illustrative) | 12 | 45 | 180 |

Heston trades compute for interpretable dynamics; SVI may win on pure fit.

---

## OOS

- **Surface OOS:** calibrate on day \(t\), score RMSE on day \(t+1\) without re-fit — illustrative mean RMSE drift +0.35 vol pts  
- **Do not conflate** with trading OOS: parameter stability ≠ vol selling edge

---

## MONTE CARLO

- Simulate 10,000 Heston paths under \(\mathbb{Q}\) with calibrated params (QE or Andersen scheme, **PLANNED**)  
- **Illustrative 30-day 95% log-return band:** \([-9.8\%, +8.1\%]\) vs BSM flat vol \([-8.9\%, +7.6\%]\) — skew from \(\rho < 0\)  
- Compare simulated IV smile at \(t+30\) to market smile — structural mismatch expected after shocks

---

## RISK

- **Model risk:** Heston is one member of a large SV class; fit ≠ truth  
- **Extrapolation:** illiquid wings drive \(\xi, \rho\); errors concentrate OTM  
- **Discretization bias** in simulation vs closed-form calibration inversion  
- **Regime breaks:** vol-of-vol spikes can invalidate slow mean reversion in \(\kappa\)

---

## SENSITIVITY

| Perturbation | Fit impact (illustrative) |
|--------------|---------------------------|
| \(\rho \to -0.85\) | Better short-dated skew; worse long-dated wings |
| Fix \(\kappa\) at 2.0 | RMSE +0.18 vol pts; faster calibration |
| Widen bid-ask 2× | Parameter drift reduced; RMSE tolerance rises |
| Remove wings | \(\xi\) poorly identified; Feller may fail |

---

## RESULT

**Conceptual finding:** Heston calibration succeeds as a **pricing and scenario-generation tool** within Robber Baron’s options stack. Sub-1 vol-point RMSE on core strikes is achievable (synthetic). Claims must stop at **risk-neutral consistency**, not “the market follows Heston.”

---

## LIMITATIONS

- \(\mathbb{Q}\) parameters do not map cleanly to physical \(\mathbb{P}\) vol forecasts  
- American exercise, dividends, and rate stochasticity omitted in base narrative  
- Local calendar/strike arbitrage may remain despite good RMSE  
- Jumps on earnings are absent — see [merton-jump-earnings-case-study.md](merton-jump-earnings-case-study)

---

## REPRODUCIBILITY

Record: surface snapshot ID, weights, bounds, optimizer seed, pricer version, Feller flag, and full parameter vector. Attach fit residual grid by \((k,\tau)\). See [`../09-options/calibration.md`](09-options/calibration).

---

## CONCLUSION

Heston belongs in Robber Baron for **vanilla surface consistency and Monte Carlo under \(\mathbb{Q}\)**. Separate pipelines must handle physical vol forecasting. Citations: Heston (1993); see [`../09-options/volatility.md`](09-options/volatility), [`../05-time-series/stochastic-volatility.md`](05-time-series/stochastic-volatility).
