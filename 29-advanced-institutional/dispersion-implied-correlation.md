# Dispersion and Implied Correlation

> **Status:** CONCEPTUAL / PLANNED  
> **Brand:** Robber Baron  
> **Cross-links:** [`variance-volatility-swaps.md`](variance-volatility-swaps), [`../09-options/volatility-surface.md`](09-options/volatility-surface), [`../12-risk/factor-risk.md`](12-risk/factor-risk)

---

## Executive Summary

**Dispersion** strategies trade **index volatility** against **constituent (single-name) volatility**. Index variance embeds **average correlation** among components. **Implied correlation** is backed out from index vs constituent option prices — exposing **correlation risk** distinct from single-name vega.

> **CONCEPTUAL**  
> Dispersion is not mechanical arbitrage: dividends, borrow, skew, rebalancing, and transaction costs create persistent basis.

---

## Index Variance Decomposition (Intuition)

For an equal-weight index with $n$ names (simplified, equal vol $\sigma$, equal correlation $\rho$):

$$
\sigma_{\text{index}}^2 \approx \rho \,\sigma^2 + \frac{1 - \rho}{n} \,\sigma^2
$$

More generally, index variance reflects:

$$
\sigma_I^2 = \sum_i w_i^2 \sigma_i^2 + \sum_{i \neq j} w_i w_j \rho_{ij} \sigma_i \sigma_j
$$

**Correlation component** dominates when $\rho$ is high and $n$ is large.

```mermaid
flowchart TB
  IDX[Index options implied var] --> IMP[Implied correlation rho_imp]
  CON[Constituent implied vars] --> IMP
  IMP --> DISP[Dispersion P and L]
  COR[Realized correlation] --> DISP
  SKEW[Index vs single-name skew] --> BASIS[Basis risk]
  DIV[Dividends borrow] --> BASIS
```

---

## Implied Correlation (Conceptual)

Given observable index variance strike $K_I^2$ and constituent strikes $K_i^2$:

$$
\rho_{\text{imp}} = f\left(K_I^2, \{K_i^2\}, \{w_i\}, \text{model assumptions}\right)
$$

Closed form exists only under simplifying assumptions (equal vol, equal weight, flat correlation). Practice uses numerical inversion with **model risk**.

---

## Dispersion Trade Structure (Educational)

Typical **short index vol / long single-name vol** (sign conventions vary):

- **Long correlation view:** short index var, long basket of constituent vars
- **Short correlation view:** reverse

Payoff depends on **realized** correlation vs priced $\rho_{\text{imp}}$ — not on correlation alone (vol levels matter).

---

## Risk Factors

| Risk | Description |
|------|-------------|
| **Correlation risk** | $\rho$ rises → index vol up relative to singles |
| **Skew mismatch** | Index skew ≠ average single-name skew |
| **Dividend risk** | Index dividend forecast vs singles |
| **Borrow / HTB** | Hard-to-borrow names in basket |
| **Rebalancing** | Index composition changes |
| **Transaction costs** | Multi-leg option books |

---

## Failure Modes

- Assuming constant $\rho$ over life of trade
- Ignoring **top-heavy** index weights (mega-cap dominance)
- Using closing prices for illiquid single-name options
- Treating implied correlation as arbitrage signal without capacity analysis

---

## Robber Baron Integration (PLANNED)

- Options chains: index + constituents PIT
- Calculator: $\rho_{\text{imp}}$ with documented assumptions
- Monte Carlo: joint path simulation for correlation stress

---

## References

- Driessen, Maenhout & Vilkov — correlation risk premium
- Carrasco — implied correlation methods
- Companion: [`variance-volatility-swaps.md`](variance-volatility-swaps)
