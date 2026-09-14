# Fixed Income Building Blocks

> **Attribution:** Academic and institutional conventions; **EXTERNAL REFERENCE** (ISDA, market practice)  
> **Status:** CONCEPTUAL / PLANNED integration  
> **Brand:** Robber Baron  
> **Cross-links:** [`../27-institutional-quant/fixed-income-models.md`](27-institutional-quant/fixed-income-models), [`interest-rate-derivatives.md`](interest-rate-derivatives), [`yield-curve-pca-key-rates.md`](yield-curve-pca-key-rates), [`../12-risk/sensitivity-analysis.md`](12-risk/sensitivity-analysis)

---

## Executive Summary

Fixed income analytics rest on a small set of **interlocking objects**: discount factors \(P(t,T)\), zero rates, forward rates, and par swap rates. From these, practitioners bootstrap curves, compute **Macaulay/modified duration**, **DV01**, **convexity**, and **key-rate durations** for hedging and scenario analysis. This page expands the summary in [`fixed-income-models.md`](27-institutional-quant/fixed-income-models) into a **self-contained building-block reference**.

> **CONCEPTUAL**  
> Robber Baron has no live curve engine. Formulas and conventions are **PLANNED** research literacy.

---

## Why It Matters

1. **Discounting** links every asset class to a term structure.
2. **Risk metrics** (DV01, key rates) drive desk hedging and [`../12-risk/scenario-analysis.md`](12-risk/scenario-analysis).
3. **Bootstrapping** is the bridge from market quotes to a consistent curve.
4. **Convention errors** (compounding, day count) dominate model risk at short horizons.

---

## Historical Context

| Era | Development |
|-----|-------------|
| 1938 | Macaulay duration |
| 1930s–60s | Modified duration, convexity refinements |
| 1970s+ | Zero-coupon bootstrapping from strips and swaps |
| 1990s | Key-rate duration (Ho, 1992; industry adoption) |
| 2020s | RFR/OIS discounting post-LIBOR transition |

---

## Mathematical Foundation

### Discount factor and zero rate

Let \(P(t,T)\) be the price at \(t\) of \$1 paid at \(T\) (risk-free in \(\mathbb{Q}\), subject to credit/CVA in practice).

**Continuously compounded zero rate** \(z(t,T)\):

$$
P(t,T) = e^{-z(t,T)(T-t)}
$$

**Periodically compounded** (annual, semiannual — **document convention**):

$$
P(t,T) = \left(1 + \frac{y(t,T)}{m}\right)^{-m(T-t)}
$$

where \(m\) is compounding frequency.

### Forward rate

**Simple forward rate** for interval \([T_1, T_2]\):

$$
F(t; T_1, T_2) = \frac{1}{T_2 - T_1}\left(\frac{P(t,T_1)}{P(t,T_2)} - 1\right)
$$

**Instantaneous forward** \(f(t,T)\):

$$
f(t,T) = -\frac{\partial}{\partial T} \ln P(t,T)
$$

Relation:

$$
P(t,T) = \exp\left(-\int_t^T f(t,u)\, du\right)
$$

### Par swap rate

For a fixed-for-floating swap with payment dates \(T_1 < \cdots < T_n\), **par rate** \(s\) satisfies:

$$
\sum_{i=1}^{n} s \,\Delta_i \, P(t,T_i) = \sum_{i=1}^{n} \Delta_i \, F(t; T_{i-1}, T_i) \, P(t,T_i)
$$

where \(\Delta_i\) is the accrual factor (day-count dependent).

### Bootstrapping

Given liquid instruments (deposits, futures, OIS, swap quotes), solve sequentially for \(P(t,T_i)\):

```mermaid
flowchart LR
  DEP[Deposits / O/N] --> P1[P at T1]
  FUT[Futures / FRAs] --> P2[P at T2]
  SWP[Swap rates] --> PN[P at Tn]
  P1 --> P2 --> PN
```

At each pillar, use closed-form or root-finding so repriced instrument matches market quote.

### Bond price and yield

Coupon bond with cash flows \(C_i\) at \(T_i\):

$$
B(t) = \sum_i C_i \, P(t,T_i)
$$

**Yield-to-maturity** \(y\) solves \(B(t) = \sum_i C_i (1+y/m)^{-m(T_i-t)}\) — **multiple roots possible** for exotic structures.

### Macaulay and modified duration

Macaulay duration (continuous zero, unit notional sketch):

$$
D_{\mathrm{Mac}} = \frac{\sum_i (T_i - t)\, C_i P(t,T_i)}{B(t)}
$$

Modified duration:

$$
D_{\mathrm{mod}} = -\frac{1}{B}\frac{\partial B}{\partial y} \approx \frac{D_{\mathrm{Mac}}}{1 + y/m}
$$

**First-order approximation:**

$$
\Delta B \approx -D_{\mathrm{mod}} \, B \, \Delta y
$$

### DV01 (dollar duration)

$$
\mathrm{DV01} = -\frac{\partial B}{\partial y} \times 10^{-4}
$$

Interpretation: approximate P&amp;L for a **1 basis point** parallel yield shift (sign convention: **document per system**).

### Convexity

$$
C = \frac{1}{B}\frac{\partial^2 B}{\partial y^2}
$$

Second-order correction:

$$
\Delta B \approx -D_{\mathrm{mod}} B \,\Delta y + \frac{1}{2} C B (\Delta y)^2
$$

Large moves and option-embedded bonds require convexity; linear DV01 alone fails.

### Key-rate duration (KRD)

Decompose yield curve into pillar shocks \(\Delta y_k\) at key maturities \(T_k\):

$$
\Delta B \approx \sum_k \mathrm{KRD}_k \, \Delta y_k
$$

where:

$$
\mathrm{KRD}_k = -\frac{1}{B}\frac{\partial B}{\partial y_k}
$$

**Partial durations** sum to modified duration under consistent definitions (approximate; depends on shock methodology).

**Key-rate DV01:**

$$
\mathrm{KRDV01}_k = \mathrm{KRD}_k \times B \times 10^{-4}
$$

See [`yield-curve-pca-key-rates.md`](yield-curve-pca-key-rates) for PCA-based factor hedging.

---

## Variable Definitions

| Symbol | Description |
|--------|-------------|
| \(P(t,T)\) | Discount factor |
| \(z, y\) | Zero / yield (convention-specific) |
| \(f(t,T)\) | Instantaneous forward rate |
| \(F(t;T_1,T_2)\) | Simple forward rate |
| \(s\) | Par swap rate |
| \(D_{\mathrm{Mac}}, D_{\mathrm{mod}}\) | Macaulay, modified duration |
| \(\mathrm{DV01}\) | Dollar value of 1bp yield move |
| \(C\) | Convexity |
| \(\mathrm{KRD}_k\) | Key-rate duration at pillar \(k\) |
| \(\Delta_i\) | Day-count accrual factor |

---

## Assumptions

1. **Deterministic curve** for static risk metrics (no vol for DV01 unless specified).
2. **Consistent compounding** across bootstrap and risk reports.
3. **Frictionless repricing** — ignores bid-ask and liquidity premia unless modeled.
4. **Credit-free** discount curve — sovereign/OIS; credit spreads handled separately.

---

## Intuition

```mermaid
flowchart TB
  subgraph Quotes["Market quotes"]
    OIS[OIS / deposits]
    SW[Swaps]
    BND[Bonds]
  end
  subgraph Curve["Curve objects"]
    P[Discount factors P]
    F[Forwards F]
    Z[Zero rates z]
  end
  subgraph Risk["Risk metrics"]
    DV[DV01]
    CV[Convexity]
    KR[Key-rate durations]
  end
  Quotes --> P
  P --> F
  P --> Z
  P --> DV
  P --> CV
  P --> KR
```

- **Bootstrapping:** sequential consistency; errors compound at long end.
- **Duration:** weighted average payment time; hedging ratio vs benchmark bond.
- **Convexity:** curvature of price-yield relationship; positive for plain bonds.
- **Key rates:** localize hedge to 2y, 5y, 10y pillars instead of parallel shift only.

---

## Bootstrapping Workflow (PLANNED)

| Step | Input | Output |
|------|-------|--------|
| 1 | O/N, tom/next, deposits | Short-end \(P\) |
| 2 | FRAs / futures (with convexity adj.) | Forward segment |
| 3 | OIS swaps | Discount curve |
| 4 | Fixed-float swaps (multi-curve) | Forward curve separate from discount |
| 5 | Sanity | Reprice inputs < tolerance |

> **PLANNED**  
> Post-LIBOR: discount on **OIS/RFR**; forwards on **term RFR** — see [`interest-rate-derivatives.md`](interest-rate-derivatives).

---

## Numerical Implementation

> **PLANNED**

| Task | Method |
|------|--------|
| Bootstrap | Sequential analytic + Newton for swap pillars |
| Duration/convexity | Finite difference on \(P\) or analytic for zeros |
| KRD | Bump pillar \(y_k\) by 1bp, reprice |
| Futures convexity | Hull-White or industry adjustment (**EXTERNAL REFERENCE**) |

See [`../27-institutional-quant/numerical-methods.md`](27-institutional-quant/numerical-methods).

---

## Data Requirements

- OIS/swap quotes (licensed vendor)
- Government bond prices
- Index definitions: day count, calendars, roll conventions
- Floppydisk (**EXTERNAL**)

---

## Example (ILLUSTRATIVE / SYNTHETIC)

**Hypothetical** discount factors at \(t=0\):

| Maturity (y) | \(P(0,T)\) | Zero (cont., %) |
|--------------|------------|-----------------|
| 1 | 0.9608 | 4.00 |
| 5 | 0.8187 | 4.00 |
| 10 | 0.6703 | 4.00 |

Flat 4% curve: 5y zero-coupon bond has \(D_{\mathrm{Mac}} \approx 5\), \(\mathrm{DV01} \approx 5 \times 0.8187 \times 10^{-4}\) per \$1 notional (illustrative scaling).

**Parallel +10bp shock:** \(\Delta B/B \approx -D_{\mathrm{mod}} \times 0.0010\).

**Not** a trading signal.

---

## Applications

- Hedge ratio construction for bond portfolios
- Scenario shocks in [`../12-risk/scenario-analysis.md`](12-risk/scenario-analysis)
- Input to equity option discounting ([`../09-options/`](09-options/))
- Foundation for [`interest-rate-derivatives.md`](interest-rate-derivatives)

---

## Robber Baron Integration (PLANNED)

| Module | Role |
|--------|------|
| Curve store | Versioned bootstrap from PIT quotes |
| Risk engine | DV01, KRD, convexity reports |
| Scenario | Parallel, butterfly, key-rate shocks |
| Validation | Reprice bootstrap inputs |

---

## Floppydisk Inputs

- PIT swap/OIS/bond quotes
- Holiday calendars and index metadata
- SOFR fixings (post-transition)

---

## Validation

- Reprice bootstrap instruments to < 0.1bp (**target spec, PLANNED**)
- KRD sum ≈ modified duration (within bump tolerance)
- Convexity improves P&amp;L vs duration-only on large shocks

---

## Failure Modes

| Failure | Cause |
|---------|-------|
| KRD do not sum | Inconsistent bump methodology |
| Negative forwards | Monotone \(P\) violated; bad quotes |
| DV01 drift | Intraday curve refresh mismatch |
| Wrong compounding | Annual vs semiannual zero confusion |
| Single-curve bootstrap | Ignores basis in multi-curve world |

---

## Model Risk

- **Static metrics** ignore vol and correlation across pillars.
- **Key-rate choice** affects hedge effectiveness.
- **Liquidity:** quoted pillars ≠ economic risk centers.

Link: [`../12-risk/model-risk.md`](12-risk/model-risk).

---

## Implementation Status

| Item | Status |
|------|--------|
| Documentation | **IMPLEMENTED** |
| Bootstrap engine | **PLANNED** |
| KRD reports | **PLANNED** |

---

## Related Models

| Model | Link |
|-------|------|
| Fixed income models (short-rate, NS) | [`../27-institutional-quant/fixed-income-models.md`](27-institutional-quant/fixed-income-models) |
| Interest rate derivatives | [`interest-rate-derivatives.md`](interest-rate-derivatives) |
| Yield curve PCA | [`yield-curve-pca-key-rates.md`](yield-curve-pca-key-rates) |
| Sensitivity analysis | [`../12-risk/sensitivity-analysis.md`](12-risk/sensitivity-analysis) |

---

## References

- Ho, T. (1992). Key rate durations: measures of interest rate risk. *Financial Analysts Journal*.
- Tuckman, B., & Serrat, A. *Fixed Income Securities* (3rd ed.).
- Hull, J. *Options, Futures, and Other Derivatives*.
- ISDA RFR conventions (**EXTERNAL REFERENCE**).
