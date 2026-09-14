# Interest Rate Derivatives

> **Attribution:** Institutional market conventions; **EXTERNAL REFERENCE** (ISDA)  
> **Status:** CONCEPTUAL / PLANNED integration  
> **Brand:** Robber Baron  
> **Cross-links:** [`fixed-income-building-blocks.md`](fixed-income-building-blocks), [`../27-institutional-quant/fixed-income-models.md`](27-institutional-quant/fixed-income-models), [`inflation-funding-cross-currency.md`](inflation-funding-cross-currency)

---

## Executive Summary

Interest rate derivatives — **swaps**, **caps/floors**, **swaptions**, **OIS**, and **basis swaps** — are priced off discount and forward curves. Post-crisis **multi-curve discounting** separates **OIS discount** from **forward projection** curves. This page documents PV mechanics, par-rate formulas, and standard instrument structures at institutional literacy level.

> **CONCEPTUAL**  
> Not investment advice. Convention tables vary by currency and CSA — document per artifact.

---

## Why It Matters

1. Swaps define **par rates** used in curve bootstrapping ([`fixed-income-building-blocks.md`](fixed-income-building-blocks)).
2. Caps/swaptions embed **rate volatility** — link to LMM in [`fixed-income-models.md`](27-institutional-quant/fixed-income-models).
3. **OIS** is the discounting backbone for collateralized derivatives.
4. **Basis swaps** encode multi-curve spreads and funding frictions.

---

## Historical Context

| Era | Development |
|-----|-------------|
| 1980s | Interest rate swap market growth |
| 1990s | Black caplet formula; BGM/LMM |
| 2008+ | OIS discounting; multi-curve framework |
| 2020s | LIBOR cessation; RFR swaps (SOFR, €STR, SONIA) |

---

## Mathematical Foundation

### Plain vanilla fixed-for-floating swap PV

Receiver of fixed (pays floating). At valuation date \(t\):

**Fixed leg:**

$$
PV_{\mathrm{fix}} = N \sum_{i=1}^{n} s \,\Delta_i \, P(t,T_i)
$$

**Floating leg** (forward-neutral, no convexity adjustment):

$$
PV_{\mathrm{flt}} = N \sum_{i=1}^{n} \Delta_i \, F(t; T_{i-1}, T_i) \, P(t,T_i)
$$

**Net PV** (receive fixed):

$$
PV = PV_{\mathrm{fix}} - PV_{\mathrm{flt}}
$$

### Par swap rate

Set \(PV = 0\):

$$
s_{\mathrm{par}} = \frac{\sum_i \Delta_i F_i P_i}{\sum_i \Delta_i P_i}
$$

where \(F_i = F(t; T_{i-1}, T_i)\), \(P_i = P(t,T_i)\).

### OIS swap

Overnight compounded floating leg vs fixed. Discount and projection both tied to **RFR overnight index** under standard OIS definitions (**ISDA — EXTERNAL REFERENCE**).

$$
PV_{\mathrm{OIS}} = N \left( s \sum_i \Delta_i P_i - \left(P(t,T_0) - P(t,T_n)\right) \right)
$$

(sketch; compounding details vary by currency).

### Caplet / floorlet (Black formula sketch)

Caplet payoff at \(T_i\): \(\Delta_i \max(L_i - K, 0)\).

Under forward measure, **Black (1976)**:

$$
\mathrm{Caplet} = N \,\Delta_i \, P(t,T_i) \left[ L_i \Phi(d_1) - K \Phi(d_2) \right]
$$

$$
d_1 = \frac{\ln(L_i/K) + \frac{1}{2}\sigma_i^2 \tau}{\sigma_i \sqrt{\tau}}, \quad d_2 = d_1 - \sigma_i \sqrt{\tau}
$$

where \(\sigma_i\) is **implied caplet vol**, \(\tau\) is option time to reset.

Floorlet replaces \(\max(K - L_i, 0)\) with put analog.

### Cap/floor as sum of caplets

$$
\mathrm{Cap} = \sum_i \mathrm{Caplet}(K, T_i)
$$

### Swaption

Option to enter swap at future \(T_{\mathrm{start}}\) with fixed rate \(K\).

**Payer swaption** (right to pay fixed): often priced via **Black on swap rate** or **Bachelier** for negative-rate regimes:

$$
\mathrm{Swaption} \approx N_{\mathrm{ann}} \left[ S \Phi(d_1) - K \Phi(d_2) \right] \times \text{(annuity factor)}
$$

where \(S\) is forward swap rate, \(N_{\mathrm{ann}}\) is annuity \(\sum \Delta_i P_i\).

> **Convention alert:** Normal vs lognormal vol quoting; shift for Bachelier — **document per currency**.

### Basis swap

Exchange floating leg on **index A** for floating on **index B** (e.g., 3m RFR vs 6m RFR, or legacy LIBOR vs OIS).

$$
PV_{\mathrm{basis}} = N \sum_i \Delta_i \left( F^A_i - F^B_i - s_{\mathrm{basis}} \right) P(t,T_i)
$$

\(s_{\mathrm{basis}}\) is quoted **basis spread** making PV = 0 at inception.

### Multi-curve discounting

Post-2008 standard for collateralized books:

| Curve | Role |
|-------|------|
| OIS / RFR | Discount \(P(t,T)\) |
| Forward (term RFR, etc.) | Project \(F(t;T_1,T_2)\) |
| Basis | Links indices via basis swaps |

```mermaid
flowchart TB
  OIS[OIS discount curve] --> PV[Derivative PV]
  FWD[Forward projection curve] --> PV
  BAS[Basis spreads] --> FWD
  VOL[Cap/swaption vol] --> OPT[Option values]
  OIS --> OPT
  FWD --> OPT
```

Single-curve discounting is **historical** for uncollateralized pre-crisis contexts — label scenarios explicitly.

---

## Variable Definitions

| Symbol | Description |
|--------|-------------|
| \(N\) | Notional |
| \(s, K\) | Swap fixed rate / strike |
| \(L_i, F_i\) | Spot / forward floating rate |
| \(\Delta_i\) | Accrual factor |
| \(P(t,T)\) | OIS discount factor |
| \(\sigma_i\) | Caplet/swaption implied vol |
| \(s_{\mathrm{basis}}\) | Basis swap spread |

---

## Assumptions

1. **ISDA definitions** for reset, payment, business day adjustment.
2. **No default** on swap counterparty (CVA handled separately — [`xva-decomposition.md`](xva-decomposition)).
3. **Deterministic curves** for linear PV; stochastic rates for options.
4. **Collateralized** discounting on OIS when CSA in place.

---

## Intuition

```mermaid
flowchart LR
  SW[Swap] --> CURVE[Curves]
  CAP[Cap/Floor] --> VOL[Implied vol]
  SWO[Swaption] --> VOL
  OIS[OIS] --> DISC[Discount]
  BAS[Basis swap] --> MC[Multi-curve]
  CURVE --> DISC
  CURVE --> MC
```

- **Swap:** exchange fixed certainty for floating exposure (or reverse).
- **Cap:** portfolio of rate call options — insurance against rising rates.
- **Swaption:** option on annuity — key for Bermudan structures (**PLANNED** advanced).
- **Basis:** compensation for index mismatch and funding.

---

## Instrument Summary

| Instrument | Primary inputs | Primary risk |
|------------|----------------|--------------|
| IRS | OIS + forward curves | DV01, KRD |
| OIS | OIS curve | DV01 |
| Cap/floor | Forward + cap vol | Vega, gamma |
| Swaption | Forward + swaption vol | Vega, DV01 |
| Basis swap | Two projection curves + basis | Spread DV01 |

---

## Numerical Implementation

> **PLANNED**

| Instrument | Method |
|------------|--------|
| Swap | Analytic leg PV |
| Caplet | Black / Bachelier |
| Swaption | Black on swap rate; LMM for consistency |
| Bermudan | LSMC, PDE (**RESEARCH**) |

See [`../27-institutional-quant/numerical-methods.md`](27-institutional-quant/numerical-methods), [`../11-monte-carlo/`](11-monte-carlo/).

---

## Data Requirements

- OIS and swap quotes
- Cap/swaption vol surfaces (normal/lognormal)
- Index fixings, calendars
- CSA currency for discount curve selection

---

## Example (ILLUSTRATIVE / SYNTHETIC)

5y receiver swap, \(N = \$10\text{mm}\), \(s = 4\%\), annual payments, flat 4% OIS curve:

- Annuity \(\approx 4.45\) years (sketch)
- At par inception, \(PV \approx 0\)
- +1bp parallel shift: \(\Delta PV \approx -\mathrm{DV01} \times 1 \approx -\$4{,}450\) (order of magnitude illustration)

**Not** a trading recommendation.

---

## Applications

- Curve construction and relative value research
- Hedging rate exposure in portfolios ([`../13-portfolio/hedging.md`](13-portfolio/hedging))
- Vol research linking to [`../27-institutional-quant/sabr-model.md`](27-institutional-quant/sabr-model) (different asset class analogy)

---

## Robber Baron Integration (PLANNED)

| Module | Role |
|--------|------|
| Swap pricer | Multi-curve PV, par rate |
| Vol surface | Cap/swaption cube storage |
| Scenario | Parallel/key-rate + vol shocks |

---

## Floppydisk Inputs

- Swap/OIS/cap quotes (licensed)
- Vol surfaces
- ISDA fallbacks metadata

---

## Validation

- Reprice par swap at inception to \(PV \approx 0\)
- Caplet strip vs market cap price
- Swaption vs SABR/LMM benchmark (**PLANNED**)

---

## Failure Modes

| Failure | Cause |
|---------|-------|
| PV sign flip | Payer vs receiver convention |
| Wrong discount | LIBOR discount in OIS world |
| Vol quoting | Normal vs lognormal mismatch |
| Convexity | Futures vs FRAs unadjusted |
| RFR compounding | In-arrears vs in-advance confusion |

---

## Model Risk

- **Multi-curve basis** not static in stress.
- **Smile** ignored if single vol per caplet.
- **Counterparty and funding** require XVA overlay.

---

## Implementation Status

| Item | Status |
|------|--------|
| Documentation | **IMPLEMENTED** |
| Swap/cap pricer | **PLANNED** |
| LMM calibration | **PLANNED** / low priority |

---

## Related Models

| Model | Link |
|-------|------|
| Building blocks | [`fixed-income-building-blocks.md`](fixed-income-building-blocks) |
| Fixed income models | [`../27-institutional-quant/fixed-income-models.md`](27-institutional-quant/fixed-income-models) |
| Cross-currency / inflation | [`inflation-funding-cross-currency.md`](inflation-funding-cross-currency) |
| XVA | [`xva-decomposition.md`](xva-decomposition) |

---

## References

- Brace, Gatarek, & Musiela (1997). The market model of interest rate dynamics.
- Henrard, M. *Interest Rate Models in the Multi-Curve Framework*.
- ISDA documentation on RFR swaps and fallbacks (**EXTERNAL REFERENCE**).
- Hull, J. *Options, Futures, and Other Derivatives*.
