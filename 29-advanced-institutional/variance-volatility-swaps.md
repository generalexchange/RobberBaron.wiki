# Variance and Volatility Swaps

> **Status:** CONCEPTUAL / PLANNED  
> **Brand:** Robber Baron  
> **Cross-links:** [`../09-options/volatility-surface.md`](09-options/volatility-surface), [`dispersion-implied-correlation.md`](dispersion-implied-correlation), [`dynamic-hedging-error.md`](dynamic-hedging-error)

---

## Executive Summary

**Variance swaps** exchange realized variance over a period for a fixed **variance strike**. **Volatility swaps** exchange realized volatility — related but not identical due to **convexity** (Jensen's inequality). Replication uses a strip of options; assumptions fail with jumps, discrete sampling, and discrete hedging.

> **CONCEPTUAL**  
> Implied vs realized variance reflects a **variance risk premium** in many empirical studies — not a guaranteed trading profit.

---

## Realized Variance

Log-return sampling (daily example):

$$
RV = \frac{AF}{n} \sum_{i=1}^{n} \left[ \ln \frac{S_i}{S_{i-1}} \right]^2
$$

where $AF$ is annualization factor (e.g., 252 for daily).

**Sampling conventions:** close-to-close, OHLC estimators, microstructure noise at high frequency.

---

## Variance Swap Payoff

At maturity $T$:

$$
\text{Payoff}_{\text{var}} = N_{\text{var}} \cdot \left( RV - K_{\text{var}}^2 \right)
$$

- $N_{\text{var}}$ — variance notional (vega notional related)
- $K_{\text{var}}^2$ — variance strike (annualized variance units)

**Volatility swap:**

$$
\text{Payoff}_{\vol} = N_{\vol} \cdot \left( \sqrt{RV} - K_{\vol} \right)
$$

Since $\mathbb{E}[\sqrt{RV}] \neq \sqrt{\mathbb{E}[RV]}$, vol swaps require **convexity adjustment** or separate replication.

---

## Replication Intuition

Model-free replication (Demeterfi et al.) approximates:

$$
K_{\text{var}}^2 \approx \frac{2}{T} \int_0^{F_0} \frac{P(K)}{K^2} dK + \frac{2}{T} \int_{F_0}^{\infty} \frac{C(K)}{K^2} dK
$$

```mermaid
flowchart LR
  OPT[Option strip across strikes] --> REP[Replicate variance]
  REP --> VS[Variance swap fair strike]
  SPOT[Spot path S_t] --> RV[Realized variance RV]
  RV --> PAY[Payoff at T]
  VS --> HEDGE[Dynamic delta hedge of options]
```

---

## Replication Caveats

| Issue | Effect |
|-------|--------|
| Discrete strikes | Truncation error |
| Jumps | Model-free formula assumes continuous diffusion |
| Discrete hedging | [`dynamic-hedging-error.md`](dynamic-hedging-error) |
| Dividends / borrow | Forward $F_0$ and put-call parity breaks |
| Skew | OTM wing prices dominate fair var |
| Counterparty / funding | OTC economics differ from textbook |

---

## Connection to Implied Volatility

ATM implied vol $\sigma_{\text{imp}}$ relates to variance strike approximately, but skew makes the relationship strike-dependent. **Volatility risk premium:**

$$
RV - K_{\text{var}}^2 \quad \text{(sign and magnitude vary over time)}
$$

Empirical average $\mathbb{E}[RV - K^2] > 0$ has appeared in equity index data — **not** a promise of future sign.

---

## Robber Baron Integration (PLANNED)

- Options chain from Floppydisk → fair var strike calculator
- L6 Monte Carlo: simulate $RV$ under Heston/jump models
- L8 Risk: vega/var notional exposure reports

---

## References

- Demeterfi, Derman, Kamal & Zou — more than you ever wanted to know about var swaps
- Carr & Madan — replication
- CBOE VIX methodology (**EXTERNAL**)
