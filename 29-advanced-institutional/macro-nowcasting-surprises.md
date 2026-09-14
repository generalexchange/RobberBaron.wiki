# Macro Nowcasting and Surprise Measurement

> **Status:** CONCEPTUAL / PLANNED  
> **Brand:** Robber Baron  
> **Cross-links:** [`economic-regime-portfolio-construction.md`](economic-regime-portfolio-construction), [`../05-time-series/kalman-filter.md`](05-time-series/kalman-filter), [`../27-institutional-quant/temporal-correctness.md`](27-institutional-quant/temporal-correctness)

---

## Executive Summary

**Macro nowcasting** estimates current-quarter economic conditions before official releases finalize. **Surprise measurement** compares realized data to **consensus expectations**, standardized by forecast-error volatility. Both require **revision-aware**, **point-in-time** datasets — ex post revised series induce lookahead in research.

> **CONCEPTUAL**  
> Macro analysis explains environments; it does not automatically yield tradable alpha. Predictive power decays quickly after release.

---

## Standardized Surprise

For indicator $x$ at time $t$:

$$
z_t = \frac{\text{actual}_t - \text{consensus}_t}{\sigma_{\text{error}}}
$$

where:

- $\text{consensus}_t$ — survey median or model forecast **known before release**
- $\sigma_{\text{error}}$ — historical RMSE or forecast-error std (rolling or expanding)

**Sign conventions** must be documented (e.g., upside surprise in payrolls vs upside in jobless claims).

---

## Revision-Aware Data

Official macro series are revised — sometimes materially (GDP, payrolls):

| Concept | Definition |
|---------|------------|
| **First release** | Value available at announcement timestamp |
| **Vintage** | Value as recorded on date $v$ |
| **Final / latest** | Current best estimate |

Research using latest-vintage history to "predict" past returns **embeds future revision information**. Robber Baron **PLANNED** policy: store $(t_{\text{release}}, t_{\text{available}}, \text{value}, \text{vintage\_id})$ tuples per [`temporal-correctness.md`](27-institutional-quant/temporal-correctness).

```mermaid
flowchart TB
  RAW[Vendor raw feed] --> VINT[Vintage store]
  CONS[Consensus snapshot at t-] --> SURP[Surprise z_t]
  VINT -->|first release only| SURP
  SURP --> REG[Regime / scenario modules]
  VINT --> QC[Revision audit]
```

---

## Dynamic Factor Model

High-dimensional macro panels compress into latent factors:

$$
x_t = \Lambda f_t + e_t
$$

where:

- $x_t$ — $N \times 1$ vector of standardized macro series
- $f_t$ — $r \times 1$ latent factors ($r \ll N$)
- $\Lambda$ — $N \times r$ loadings
- $e_t$ — idiosyncratic noise, $e_t \sim (0, \Psi)$

**State-space form** (for Kalman filtering):

$$
f_t = A f_{t-1} + u_t, \quad u_t \sim (0, Q)
$$

$$
x_t = \Lambda f_t + e_t
$$

Nowcast of GDP growth might be $\hat{f}_{t|\mathcal{I}_t}$ using information set $\mathcal{I}_t$ available **before** the release.

See [`../05-time-series/kalman-filter.md`](05-time-series/kalman-filter) for filter intuition.

---

## Publication Lags and Calendar Effects

- **Release calendar:** month-of-year seasonality in surprise volatility
- **Holiday shifts:** payroll weeks, Chinese New Year, etc.
- **Missing data:** factor models must handle ragged edges
- **Real-time vs revised analysis:** label research artifacts explicitly

---

## Explanatory vs Predictive Use

| Use | Valid? | Caveat |
|-----|--------|--------|
| Post-hoc regime labeling | Yes (ex post) | Not tradable |
| Real-time nowcast | Research | Large error bands |
| Surprise → immediate price move | Event study | Microstructure, positioning |
| Surprise → multi-month return | Weak | Overfitting, publication bias |

---

## Failure Modes

- **Consensus staleness** — stale forecasts inflate $|z_t|$
- **Error variance mis-estimation** — $\sigma_{\text{error}}$ regime-dependent
- **Lookahead from revisions** — invalid backtests
- **Mixed frequencies** — monthly vs weekly alignment
- **Data snooping** across many indicators

---

## Robber Baron Integration (PLANNED)

- Floppydisk: PIT macro vintages + consensus snapshots
- L3 Features: surprise $z_t$, nowcast $\hat{x}_{t|\mathcal{I}_t}$
- L8 Risk: macro shock scenarios for [`reverse-stress-testing.md`](reverse-stress-testing)
- Validation: real-time replication study with frozen vintages

---

## References

- Giannone, Reichlin & Small (2008) — nowcasting
- Bańbura, Giannone & Reichlin — large BVAR / factor nowcasts
- Clements & Galvão — real-time data and revisions
