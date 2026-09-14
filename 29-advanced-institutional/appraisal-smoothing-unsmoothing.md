# Appraisal Smoothing and Unsmoothing

> **Status:** CONCEPTUAL / PLANNED  
> **Brand:** Robber Baron  
> **Cross-links:** [`private-markets-valuation-performance.md`](private-markets-valuation-performance), [`../05-time-series/autocorrelation.md`](05-time-series/autocorrelation)

---

## Executive Summary

Private-asset **reported returns** often appear **smoother** than economic reality because appraisals update slowly and serially. **Unsmoothing** models attempt to recover latent true returns — results are **model-dependent**, not observed market prices.

> **CONCEPTUAL**  
> Unsmoothed volatilities are estimates with wide uncertainty; do not treat as high-frequency truth.

---

## First-Order Smoothing Model

$$
r^{\text{obs}}_t = \alpha \, r^{\text{true}}_t + (1 - \alpha) \, r^{\text{obs}}_{t-1}
$$

where $\alpha \in (0,1]$ is the **appraisal adjustment speed**.

Implications:

- $\text{Var}(r^{\text{obs}}) < \text{Var}(r^{\text{true}})$ when $\alpha < 1$
- Positive **autocorrelation** in observed returns
- **Beta** to public markets underestimated without adjustment

---

## Unsmoothing (Getmansky-Lo-Makarov Style)

Invert the MA(1) structure (under assumptions):

$$
r^{\text{true}}_t \approx \frac{r^{\text{obs}}_t - (1-\alpha) r^{\text{obs}}_{t-1}}{\alpha}
$$

Estimate $\alpha$ from autocorrelation of $r^{\text{obs}}$ or via MLE.

```mermaid
flowchart LR
  TRUE[True economic returns] --> APPR[Appraisal process alpha]
  APPR --> OBS[Observed returns r_obs]
  OBS --> EST[Estimate alpha]
  EST --> UNS[Unsmoothed r_true hat]
  UNS --> VOL[Adjusted volatility beta]
```

---

## Consequences for Risk Metrics

| Metric on $r^{\text{obs}}$ | Bias |
|----------------------------|------|
| Volatility | Downward |
| Sharpe ratio | Upward (numerator and denominator effects) |
| Correlation with public markets | Downward |
| Max drawdown | Smoothed / delayed |

---

## Limitations

- **Model misspecification** — not all smoothing is MA(1)
- **Stale marks in crises** — $\alpha$ may be time-varying
- **Selection** — funds with more frequent marks look different
- **Cannot verify** $r^{\text{true}}$ without exits/secondary transactions

---

## Robber Baron Integration (PLANNED)

- Private-assets analytics: optional unsmoothing layer with $\alpha$ sensitivity bands
- Report ranges, not point "true vol"

---

## References

- Getmansky, Lo & Makarov (2004) — appraisal smoothing
- Geltner et al. — real estate smoothing
- Companion: [`private-markets-valuation-performance.md`](private-markets-valuation-performance)
