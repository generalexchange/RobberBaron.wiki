# Economic Regime Portfolio Construction

> **Status:** CONCEPTUAL / PLANNED  
> **Brand:** Robber Baron  
> **Cross-links:** [`equal-risk-contribution-deep-dive.md`](equal-risk-contribution-deep-dive), [`macro-nowcasting-surprises.md`](macro-nowcasting-surprises), [`reverse-stress-testing.md`](reverse-stress-testing), [`../13-portfolio/portfolio-construction.md`](13-portfolio/portfolio-construction)

---

## Executive Summary

Institutional strategic portfolios often organize risk around **economic environments** defined by **growth and inflation surprises relative to priced expectations**, not by absolute levels of GDP or CPI. Returns depend on whether realized macro outcomes **beat or miss** what markets already discount — affecting discount rates, cash-flow revisions, risk premia, liquidity, and policy reactions simultaneously.

> **CONCEPTUAL**  
> Robber Baron does not implement regime-based allocation. This page documents the framework for planned portfolio and scenario modules.

---

## Why Surprises, Not Levels

A common beginner mistake is labeling regimes by **level** (high growth / low inflation). Markets are forward-looking; asset prices embed expectations. Two economies can share similar growth **levels** but differ in whether growth **surprised** relative to consensus.

Define standardized surprises (see [`macro-nowcasting-surprises.md`](macro-nowcasting-surprises)):

$$
z^{\text{growth}}_t = \frac{\text{actual}_t - \text{consensus}_t}{\sigma_{\text{forecast error}}}
$$

$$
z^{\text{inflation}}_t = \frac{\pi^{\text{actual}}_t - \pi^{\text{consensus}}_t}{\sigma_{\pi,\text{error}}}
$$

A **four-quadrant surprise matrix** (conceptual, not a trading signal):

| | Inflation surprise **↑** | Inflation surprise **↓** |
|---|---|---|
| **Growth surprise ↑** | Reflation / expansionary surprise | Goldilocks-style (nominal growth without inflation shock) |
| **Growth surprise ↓** | Stagflationary surprise | Deflationary / recessionary surprise |

```mermaid
quadrantChart
  title Growth-Inflation Surprise Matrix (conceptual)
  x-axis Low inflation surprise --> High inflation surprise
  y-axis Low growth surprise --> High growth surprise
  quadrant-1 Reflation
  quadrant-2 Goldilocks
  quadrant-3 Deflationary
  quadrant-4 Stagflation
```

Asset sensitivities are **state-dependent** and **nonlinear**. Bonds may hedge equity in one quadrant and fail in another when correlation structure shifts.

---

## Regime Uncertainty and Classification Error

Ex post historical labels (e.g., "2008 was a deflationary growth shock") are **not** the same as tradable real-time classification:

1. **Data revisions** — GDP and inflation are revised; vintage matters.
2. **Publication lags** — real-time signals arrive with delay.
3. **Mixed signals** — growth and inflation surprises can conflict within a month.
4. **Regime instability** — transition probabilities are poorly identified.

Let $\mathbf{s}_t \in \Delta^{K-1}$ be a soft regime posterior (probabilities sum to 1). Portfolio weights can be **mixtures**:

$$
w_t = \sum_{k=1}^{K} s_{t,k}\, w^{(k)}
$$

where $w^{(k)}$ is the strategic allocation conditional on regime $k$. **Regime uncertainty** adds estimation error beyond covariance uncertainty alone.

---

## Risk-Balanced Allocation (Public Context)

> **EXTERNAL — Public institutional context**  
> Public research from large systematic macro managers describes **risk-balanced** strategic portfolios that seek relatively stable performance across growth/inflation **environments**, emphasizing balance of risk contributions rather than return forecasting. See [Bridgewater — The All Weather Story](https://www.bridgewater.com/research-and-insights/the-all-weather-story) (**EXTERNAL**, educational context only; not proprietary methodology).

Robber Baron treats this as **conceptual motivation**, not replication:

- Link to ERC math: [`equal-risk-contribution-deep-dive.md`](equal-risk-contribution-deep-dive)
- Link to stub overview: [`../13-portfolio/risk-parity.md`](13-portfolio/risk-parity)

Risk-balanced design **does not** imply:

- Guaranteed diversification in crises
- Immunity to correlation spikes (e.g., bond-equity correlation reversal)
- Freedom from leverage and funding constraints

---

## Portfolio Construction Workflow (PLANNED)

```mermaid
flowchart TB
  M[Macro releases + consensus] --> Z[Surprise z-scores]
  Z --> R[Regime posterior s_t]
  R --> W[Regime-conditional weights w_k]
  W --> BLEND[Blend w_t = sum s_k w_k]
  COV[Covariance Sigma_t] --> RC[Risk contributions]
  BLEND --> RC
  RC --> STRESS[Reverse stress tests]
  STRESS --> GOV[Governance / limits]
```

1. **Define surprise indicators** with revision-aware vintages (Floppydisk **PLANNED**).
2. **Estimate regime probabilities** (HMM, threshold models, or expert priors — all fragile).
3. **Map regimes to factor/asset sensitivities** — historically unstable.
4. **Balance risk contributions** within and across regimes.
5. **Stress** with [`reverse-stress-testing.md`](reverse-stress-testing).

---

## Assumptions and Limitations

| Assumption | Failure mode |
|------------|--------------|
| Stable regime–return mapping | Structural breaks, policy regime changes |
| Observable surprises in real time | Revisions, measurement error |
| Linear factor exposures | Convexity, liquidity gaps |
| Diversification across quadrants | Correlation collapse, deleveraging |

---

## Robber Baron Integration (PLANNED)

- **L5 Forecasts:** macro surprise distributions, not point regime labels.
- **L6 Monte Carlo:** joint paths for growth/inflation surprises and asset returns.
- **L8 Risk:** scenario and reverse-stress modules tied to macro factors.
- **Validation:** out-of-sample regime classification accuracy is usually weak — document honestly.

---

## References

- Public risk-balanced allocation context: [Bridgewater All Weather story](https://www.bridgewater.com/research-and-insights/the-all-weather-story) (**EXTERNAL**)
- Ang & Bekaert — regime-switching asset allocation (academic)
- Companion: [`macro-nowcasting-surprises.md`](macro-nowcasting-surprises), [`equal-risk-contribution-deep-dive.md`](equal-risk-contribution-deep-dive)
