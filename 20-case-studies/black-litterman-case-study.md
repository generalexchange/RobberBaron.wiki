# Case Study: Black–Litterman Portfolio Views

> **Status:** CONCEPTUAL research narrative  
> **As of:** documentation pass 2026-09  
> **Numbers:** ILLUSTRATIVE / SYNTHETIC — not Robber Baron performance

---

## QUESTION

How should Robber Baron combine equilibrium prior returns with discretionary or model-generated views without producing extreme, unstable weights when views are noisy or correlated?

---

## DATA

- **Universe (synthetic):** 12 U.S. large-cap sector ETFs, daily returns 2018-01-01 → 2024-06-30 (1,638 trading days)  
- **Inputs:** market-cap weights \(\mathbf{w}^{\mathrm{mkt}}\), return covariance \(\boldsymbol{\Sigma}\) (252-day rolling), risk-free \(r_f = 4.2\%\) (illustrative annualized)  
- **Views (synthetic):** two relative views — “XLK outperforms XLF by 150 bps/year” and “XLE underperforms SPY by 80 bps/year”  
- **Confidence:** view uncertainty matrix \(\boldsymbol{\Omega}\) tied to \(\tau = 0.025\) scaling of \(\boldsymbol{\Sigma}\)

---

## HYPOTHESIS

Black–Litterman (BL) posterior expected returns produce smoother, more diversified weights than raw mean-variance optimization on sample means, while still reflecting stated views when those views carry moderate confidence.

---

## FEATURES

| Feature | Role |
|---------|------|
| Implied equilibrium returns \(\boldsymbol{\Pi}\) | Prior anchor from reverse optimization |
| View matrix \(\mathbf{P}\), view returns \(\mathbf{Q}\) | Encode relative/absolute beliefs |
| Pick uncertainty \(\boldsymbol{\Omega}\) | Controls view strength vs prior |
| Risk aversion \(\delta\) | Links market weights to equilibrium |
| Turnover / concentration penalties (optional) | Practical portfolio constraints |

---

## MODEL

**Black–Litterman posterior (conceptual):**

\[
\boldsymbol{\mu}_{\mathrm{BL}} = \left[(\tau\boldsymbol{\Sigma})^{-1} + \mathbf{P}^\top\boldsymbol{\Omega}^{-1}\mathbf{P}\right]^{-1}\left[(\tau\boldsymbol{\Sigma})^{-1}\boldsymbol{\Pi} + \mathbf{P}^\top\boldsymbol{\Omega}^{-1}\mathbf{Q}\right]
\]

Portfolio weights from mean-variance on \(\boldsymbol{\mu}_{\mathrm{BL}}\) with constraint \(\mathbf{1}^\top\mathbf{w}=1\), \(w_i \geq 0\) (long-only illustrative run).

---

## BASELINE

1. **Market-cap benchmark** — hold \(\mathbf{w}^{\mathrm{mkt}}\)  
2. **Sample mean-variance** — optimize on 252-day sample means with same \(\boldsymbol{\Sigma}\)  
3. **Equal weight** — \(1/N\) allocation

---

## TRAINING

- **Estimation window:** rolling 252 trading days for \(\boldsymbol{\Sigma}\) (Ledoit–Wolf shrinkage, illustrative)  
- **Equilibrium:** \(\boldsymbol{\Pi} = \delta \boldsymbol{\Sigma} \mathbf{w}^{\mathrm{mkt}}\) with \(\delta = 2.5\) (synthetic)  
- **Views:** fixed for the narrative; in production, views would arrive from separate forecast modules with provenance tags  
- **No in-sample peeking** at OOS evaluation dates when selecting \(\tau\)

---

## VALIDATION

- **Temporal integrity:** refit \(\boldsymbol{\Sigma}\) and BL posterior monthly; evaluate next-month realized returns  
- **Sensitivity:** sweep \(\tau \in \{0.01, 0.025, 0.05\}\) and view confidence scalars  
- **Stability:** track weight changes vs market portfolio (turnover)  
- **Null:** random views with same \(\boldsymbol{\Omega}\) structure should not persistently beat market

---

## BACKTEST

**Protocol (illustrative, synthetic summary statistics):**

| Metric | Market | Sample MV | Black–Litterman |
|--------|--------|-----------|-----------------|
| Ann. return | 9.1% | 11.4% | 10.2% |
| Ann. vol | 14.8% | 18.6% | 15.3% |
| Max 1M drawdown | −12.3% | −19.7% | −13.1% |
| Avg monthly turnover | 0.4% | 22.8% | 4.6% |

*These figures are pedagogical placeholders, not empirical Robber Baron output.*

---

## OOS

- **Holdout:** 2023-07-01 → 2024-06-30 (252 days), not used for \(\tau\) or view confidence tuning  
- **OOS observation (synthetic):** BL Sharpe 0.61 vs sample MV 0.48 vs market 0.55 — BL reduces turnover and drawdown at modest return cost  
- **Failure check:** when views are deliberately wrong (sign-flipped), BL should not outperform market without tight \(\boldsymbol{\Omega}\)

---

## MONTE CARLO

- Simulate 5,000 multi-year paths from fitted \(\boldsymbol{\Sigma}\) and \(\boldsymbol{\mu}_{\mathrm{BL}}\)  
- **Illustrative 95% interval** for 1-year portfolio vol: 13.9%–16.8% (BL) vs 16.2%–22.4% (sample MV)  
- Stress: inflate \(\boldsymbol{\Sigma}\) by 1.5× — BL weights remain bounded; sample MV can concentrate in low-vol names

---

## RISK

- **Concentration:** Herfindahl index 0.11 (BL) vs 0.19 (sample MV) — illustrative  
- **View collision:** conflicting views on overlapping sectors inflate posterior uncertainty — must surface in `ResearchResult`  
- **Estimation error in \(\boldsymbol{\Sigma}\)** dominates when \(N\) is large relative to \(T\)

---

## SENSITIVITY

| Knob | Effect (qualitative) |
|------|----------------------|
| \(\tau \uparrow\) | Posterior closer to equilibrium; weights → market |
| \(\boldsymbol{\Omega} \downarrow\) | Views dominate; turnover and concentration rise |
| Shrinkage on \(\boldsymbol{\Sigma}\) | Reduces extreme weights in sample MV baseline |
| Long-only constraint | Caps expression of strong relative views |

---

## RESULT

**Conceptual finding:** BL acts as a **regularized bridge** between equilibrium and views. For Robber Baron, the value is not “better Sharpe” in a single backtest but **controlled incorporation of forecast modules** without mean-variance blow-ups. Sample MV is retained as a **strawman** that often looks good in-sample and fragile OOS.

---

## LIMITATIONS

- Equilibrium \(\boldsymbol{\Pi}\) depends on \(\mathbf{w}^{\mathrm{mkt}}\) and \(\delta\) — not uniquely identifiable  
- Views are treated as Gaussian; tail disagreements are poorly modeled  
- Transaction costs and capacity omitted from core BL algebra  
- Correlated views require careful \(\mathbf{P}\) design — ad hoc views leak double-counting

---

## REPRODUCIBILITY

A future Robber Baron `ResearchResult` would record:

- `data_as_of`, universe hash, \(\boldsymbol{\Sigma}\) estimator config  
- \(\mathbf{P}, \mathbf{Q}, \boldsymbol{\Omega}, \tau, \delta\)  
- Optimizer constraints and random seed (if any tie-breaking)  
- Baseline IDs: `market_cap`, `sample_mv`, `equal_weight`

See [`../16-research/computational-provenance.md`](16-research/computational-provenance).

---

## CONCLUSION

Black–Litterman belongs in Robber Baron as a **portfolio fusion layer**: equilibrium prior + probabilistic views + explicit uncertainty. It is not a forecast oracle (ADR-008). Link: [`../13-portfolio/mean-variance.md`](13-portfolio/mean-variance), [`../13-portfolio/factor-models.md`](13-portfolio/factor-models).
