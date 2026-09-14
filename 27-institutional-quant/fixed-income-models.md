# Fixed Income Models

> **Attribution:** Academic models; Used by institutions; Institutional methodologies  
> **Status:** CONCEPTUAL / PLANNED integration  
> **Brand:** Robber Baron  
> **Cross-links:** [`../03-market-data/futures.md`](03-market-data/futures), [`../12-risk/sensitivity-analysis.md`](12-risk/sensitivity-analysis), [`numerical-methods.md`](numerical-methods)

---

## Executive Summary

Fixed income modeling spans **short-rate models**, **Heath–Jarrow–Morton (HJM)** forward-rate frameworks, **Brace–Gatarek–Musiela (BGM) / Libor Market Model (LMM)**, and **curve fitting** (Nelson–Siegel, Svensson). Post-LIBOR transition, **SOFR**-based conventions add **overnight RFR compounding** and **multi-curve** discounting complexity.

> **CONCEPTUAL**  
> Robber Baron has no fixed income pricer. This page is institutional literacy for **PLANNED** rates research.

---

## Why It Matters

Rates underpin discounting, forward curves, and macro regime analysis. Even equity-focused Robber Baron research needs:

1. **Risk-free discount** conventions for options ([`../09-options/`](09-options/)).
2. **Scenario engines** for curve shocks ([`../12-risk/scenario-analysis.md`](12-risk/scenario-analysis)).
3. **Honest labeling** of SOFR vs legacy LIBOR documentation.

---

## Historical Context

| Era | Development |
|-----|-------------|
| 1970s–80s | Vasicek, CIR, Ho–Lee short-rate models |
| 1990 | Hull–White (extended Vasicek) |
| 1992 | HJM forward rate framework |
| 1997 | BGM/LMM for cap/floor/swaption markets |
| 1987 / 1994 | Nelson–Siegel / Svensson yield curve fitting |
| 2020s | SOFR transition, RFR compounding |

---

## Mathematical Foundation

### Short-rate models

**Vasicek:**

$$
dr_t = \kappa (\theta - r_t) \, dt + \sigma \, dW_t
$$

**Cox–Ingersoll–Ross (CIR):**

$$
dr_t = \kappa (\theta - r_t) \, dt + \sigma \sqrt{r_t} \, dW_t
$$

**Hull–White (time-dependent extension):**

$$
dr_t = [\theta(t) - \kappa r_t] \, dt + \sigma \, dW_t
$$

| Model | Tractability | Issue |
|-------|--------------|-------|
| Vasicek | Affine bond prices | Negative rates possible |
| CIR | Non-negative if Feller holds | Less flexible fit |
| Hull–White | Fits initial curve exactly | Parameters time-dependent |

### HJM (forward rates)

Instantaneous forward rate \(f(t,T)\):

$$
df(t,T) = \mu(t,T) \, dt + \sigma(t,T) \, dW_t
$$

**No-arbitrage drift condition:**

$$
\mu(t,T) = \sigma(t,T) \int_t^T \sigma(t,u) \, du
$$

(Drift determined by volatility structure — model implementation focuses on \(\sigma(t,T)\).)

### BGM / LMM (discrete tenors)

Forward Libor/SOFR rates \(L_i(t)\) for accrual periods \([T_i, T_{i+1}]\):

$$
\frac{dL_i(t)}{L_i(t)} = \mu_i(t) \, dt + \sigma_i(t) \, dW_i(t)
$$

With **lognormal** assumption under appropriate measure, **Black formula** prices caplets.

> **PLANNED**  
> SOFR LMM uses **RFR compounding** and **lookback / observation shift** conventions per ISDA — document convention tables per artifact.

### Nelson–Siegel yield curve

Instantaneous forward rate:

$$
f(m) = \beta_0 + \beta_1 e^{-m/\tau} + \beta_2 \frac{m}{\tau} e^{-m/\tau}
$$

Zero yield:

$$
y(m) = \beta_0 + \beta_1 \frac{1 - e^{-m/\tau}}{m/\tau} + \beta_2 \left( \frac{1 - e^{-m/\tau}}{m/\tau} - e^{-m/\tau} \right)
$$

### Svensson extension

Adds second hump term with \((\beta_3, \tau_2)\) for richer long-end fit.

---

## Variable Definitions

| Symbol | Meaning |
|--------|---------|
| \(r_t\) | Short rate |
| \(f(t,T)\) | Instantaneous forward rate |
| \(L_i\) | Discrete forward rate (tenor \(i\)) |
| \(\kappa, \theta, \sigma\) | Mean reversion, long-run level, vol |
| \(\beta_0..\beta_3, \tau, \tau_2\) | Nelson–Siegel–Svensson loadings |
| \(m\) | Maturity in years |

---

## Assumptions

1. **Frictionless markets**, continuous trading (theoretical).
2. **No-arbitrage** for HJM/LMM drift restrictions.
3. **Measure choice** (risk-neutral vs real-world) documented per use.
4. **Curve data quality** — stale quotes break calibration.

---

## Intuition

```mermaid
flowchart TB
  subgraph ShortRate["Short-rate models"]
    V[Vasicek]
    CIR[CIR]
    HW[Hull-White]
  end
  subgraph Forward["Forward-rate models"]
    HJM[HJM]
    LMM[BGM / LMM]
  end
  subgraph Fit["Curve fitting"]
    NS[Nelson-Siegel]
    SV[Svensson]
  end
  ShortRate --> Bonds[Bond / option prices]
  Forward --> Derivs[Caps / swaptions]
  Fit --> Macro[Macro factors + scenarios]
```

- **Short-rate:** good for trees/trinomials, less for calibrating all caplets.
- **LMM:** market-consistent cap/swaption vol, heavy dimensionality.
- **NS/Svensson:** fast macro curve parameterization, not derivative arbitrage engine.

---

## SOFR Transition (Institutional Methodologies)

| Topic | Note |
|-------|------|
| LIBOR cessation | Legacy docs reference USD LIBOR — label **historical** |
| SOFR | Overnight RFR; compounded in arrears |
| Multi-curve | Discount (OIS) vs forward (term SOFR / futures) |
| Fallbacks | ISDA protocol — **EXTERNAL REFERENCE** |

> **WARNING**  
> Using LIBOR discounting assumptions in 2026+ research without explicit scenario labeling is a **temporal correctness** failure ([`temporal-correctness.md`](temporal-correctness)).

---

## Numerical Implementation

> **PLANNED**

| Model | Method |
|-------|--------|
| Hull–White | Trinomial tree, analytic bond options |
| HJM | Monte Carlo on forward curve grid |
| LMM | MC with PCA factor reduction |
| NS/Svensson | Nonlinear least squares on yields |

See [`numerical-methods.md`](numerical-methods), [`../11-monte-carlo/`](11-monte-carlo/).

---

## Calibration

| Target | Model |
|--------|-------|
| Initial yield curve | Hull–White \(\theta(t)\), NS params |
| Cap/swaption vol surface | LMM vols \(\sigma_i\) |
| Historical dynamics | Vasicek/CIR on short rate series |

---

## Data Requirements

- Government bond prices / yields
- OIS discount curves
- SOFR futures, swap quotes (licensed)
- Index definitions (compounding, holidays)

Floppydisk (**EXTERNAL**).

---

## Example (ILLUSTRATIVE / SYNTHETIC)

**Nelson–Siegel fit** to synthetic yields:

| Maturity (y) | 1 | 2 | 5 | 10 | 30 |
|--------------|---|---|---|----|-----|
| Yield (%) | 4.5 | 4.3 | 4.0 | 3.9 | 4.1 |

Fit yields \((\beta_0, \beta_1, \beta_2, \tau)\) — illustrative shape: modest inversion at short end.

**Not** a trading signal.

---

## Applications

- Discount curve for equity options
- Macro scenario shocks (parallel / butterfly)
- Swaption/cap research (**PLANNED**)
- Factor interpretation of yield curve ([`../13-portfolio/factor-models.md`](13-portfolio/factor-models))

---

## Robber Baron Integration (PLANNED)

| Module | Role |
|--------|------|
| Curve store | Versioned NS/Svensson + vendor curves |
| Scenario engine | Parallel/butterfly/key-rate shocks |
| Options | Risk-free input to [`../09-options/`](09-options/) |
| Validation | Repricing sanity checks |

---

## Floppydisk Inputs

- PIT government bond datasets
- SOFR fixings and futures
- Index metadata (day count, calendars)

---

## Validation

- Reprice liquid bonds to < 1bp error (target spec, **PLANNED**)
- Arbitrate butterfly on fitted NS vs market
- Compare short-rate MC to analytic HW bond prices

---

## Failure Modes

| Failure | Cause |
|---------|-------|
| Negative rates in Vasicek | Model misspec post-2008 |
| LMM explosion | Discretization + wrong measure |
| Wrong curve | LIBOR vs SOFR mix |
| Overfit NS | Too few bonds |

---

## Model Risk

- **Model hierarchy:** NS fit ≠ derivatives desk LMM.
- **Regime shifts:** Central bank policy breaks stationary calibrations.
- **Basis risk:** Multi-curve basis not captured in single-curve Vasicek.

---

## Implementation Status

| Item | Status |
|------|--------|
| Documentation | **IMPLEMENTED** |
| Curve engine | **PLANNED** |
| LMM pricer | **PLANNED** / low priority |

---

## Related Models

| Model | Link |
|-------|------|
| Ornstein–Uhlenbeck | [`ornstein-uhlenbeck.md`](ornstein-uhlenbeck) |
| Monte Carlo | [`../11-monte-carlo/`](11-monte-carlo/) |
| Scenario analysis | [`../12-risk/scenario-analysis.md`](12-risk/scenario-analysis) |

---

## References

- Heath, D., Jarrow, R., & Morton, A. (1992). Bond pricing and the term structure of interest rates.
- Brace, A., Gatarek, D., & Musiela, M. (1997). The market model of interest rate dynamics.
- Nelson, C., & Siegel, A. (1987). Parsimonious modeling of yield curves.
- Svensson, L. (1994). Estimating and interpreting forward interest rates.
- Hull, J. *Options, Futures, and Other Derivatives*.
- ISDA RFR documentation (**EXTERNAL REFERENCE**).
