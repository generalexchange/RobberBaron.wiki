# Counterparty Exposure Measures

> **Attribution:** Institutional practice; academic (Brigo et al.); **EXTERNAL REFERENCE** (BCBS)  
> **Status:** CONCEPTUAL / PLANNED integration  
> **Brand:** Robber Baron  
> **Cross-links:** [`collateral-netting-csa.md`](collateral-netting-csa), [`xva-decomposition.md`](xva-decomposition), [`../11-monte-carlo/`](11-monte-carlo/), [`../12-risk/var.md`](12-risk/var)

---

## Executive Summary

Counterparty credit risk on derivatives is **path-dependent** and **asymmetric**: exposure is the **positive part** of mark-to-market after netting and collateral. Standard metrics include **expected exposure (EE)**, **expected positive exposure (EPE)**, and **potential future exposure (PFE)** at confidence levels. **Monte Carlo simulation** of market factors generates **exposure profiles** over time.

> **CONCEPTUAL**  
> Sign conventions and averaging measures vary by institution — **document per implementation**.

---

## Why It Matters

1. **Credit limits** and **PFE limits** gate counterparty business.
2. **CVA** integrates EE against default probability ([`xva-decomposition.md`](xva-decomposition)).
3. **IM** sizing references PFE over MPOR ([`collateral-netting-csa.md`](collateral-netting-csa)).
4. **Wrong-way risk** when exposure correlates with counterparty default.

---

## Historical Context

| Era | Development |
|-----|-------------|
| 1990s | BIS OTC derivatives exposure guidelines |
| 2000s | EPE/PFE standard in banking |
| 2010+ | CVA capital (Basel III); SA-CCR |
| 2015+ | IM for non-cleared; exposure sim at scale |

---

## Mathematical Foundation

### Exposure at time \(t\)

For netting set value \(V_t\) (to institution) and collateral \(C_t\):

$$
E_t = \max(V_t - C_t, 0)
$$

**Negative exposure** (institution owes CP) often tracked separately for DVA:

$$
E_t^- = \max(C_t - V_t, 0)
$$

### Expected exposure (EE)

$$
\mathrm{EE}(t) = \mathbb{E}[E_t]
$$

Under measure used for simulation (**document \(\mathbb{Q}\) vs \(\mathbb{P}\)**).

### Expected positive exposure (EPE)

Time average of EE over horizon \([0, T]\):

$$
\mathrm{EPE} = \frac{1}{T}\int_0^T \mathrm{EE}(t)\, dt
$$

Discrete approximation on dates \(t_1, \ldots, t_n\):

$$
\mathrm{EPE} \approx \frac{1}{n}\sum_{j=1}^{n} \mathrm{EE}(t_j)
$$

### Potential future exposure (PFE)

**PFE** at confidence \(\alpha\) (e.g., 95%, 97.5%):

$$
\mathrm{PFE}_\alpha(t) = \inf\{ x : \mathbb{P}(E_t \leq x) \geq \alpha \}
$$

**Effective EPE** for regulatory SA-CCR uses specified \(\alpha\) and horizons — **EXTERNAL REFERENCE** (BCBS).

### Exposure profile

Sequence \(\mathrm{EE}(t_j)\) and \(\mathrm{PFE}_\alpha(t_j)\) over grid — peaks before amortizing swaps roll off.

```mermaid
flowchart TB
  MC[Monte Carlo paths] --> V[Simulate V_t per path]
  V --> COLL[Apply CSA collateral C_t]
  COLL --> E[E_t = max V - C 0]
  E --> EE[EE = average across paths]
  E --> PFE[PFE = quantile across paths]
  EE --> PROFILE[Exposure profile over time]
  PFE --> PROFILE
```

### Monte Carlo workflow

1. Simulate risk factors (rates, FX, vol) under chosen measure.
2. Revalue netting set on each path and date → \(V_t^{(\omega)}\).
3. Apply CSA rules → \(C_t^{(\omega)}\).
4. Compute \(E_t^{(\omega)}\).
5. Aggregate: mean → EE; quantile → PFE.

### Netting and aggregation

Portfolio of trades \(i\):

$$
V_t = \sum_{i \in \mathcal{N}} V_{i,t}
$$

within netting set \(\mathcal{N}\) with close-out netting.

**Marginal exposure** of new trade: incremental PFE contribution — **computationally intensive**.

### Wrong-way risk

Exposure \(E_t\) **positively correlated** with counterparty default intensity \(\lambda_t\):

$$
\mathrm{Cov}(E_t, \lambda_t) > 0
$$

Example: bank long commodity forward to energy CP when oil rises.

**Right-way:** negative correlation reduces CVA.

---

## Variable Definitions

| Symbol | Description |
|--------|-------------|
| \(V_t\) | Netting set MTM |
| \(C_t\) | Collateral |
| \(E_t\) | Exposure (positive) |
| \(\mathrm{EE}(t)\) | Expected exposure at \(t\) |
| \(\mathrm{EPE}\) | Average EE over horizon |
| \(\mathrm{PFE}_\alpha(t)\) | Exposure quantile at \(t\) |
| \(\mathcal{N}\) | Netting set |

---

## Assumptions

1. **Marking model** matches front office for \(V_t\).
2. **Perfect collateralization** in base case — gap risk separate.
3. **Independent factors** unless correlation matrix specified.
4. **Static portfolio** over horizon (no new trades) unless rolled.

---

## Intuition

- **EE:** average amount at risk if CP defaults today (forward: on future dates).
- **EPE:** single scalar summary for limits/capital.
- **PFE:** stress exposure — "how bad can it get" at percentile.
- **Profile shape:** swaps often peak mid-life then decay.
- **Collateral:** pulls profile toward zero above threshold.

---

## Metric Comparison

| Metric | Question answered | Typical use |
|--------|-------------------|-------------|
| EE\((t)\) | Average exposure at date | CVA profile |
| EPE | Average over life | Limits, SA-CCR input |
| PFE\(_\alpha\) | Tail exposure at date | IM, stress limits |
| Max PFE | Peak tail over horizon | Conservative limit |

---

## Numerical Implementation

> **PLANNED**

| Task | Method |
|------|--------|
| Path simulation | MC on factors ([`../11-monte-carlo/`](11-monte-carlo/)) |
| Revaluation | Full repricing or sensitivity-based bump (**PLANNED**) |
| CSA | Path-dependent collateral rules |
| PFE | Empirical quantile per date |

Performance: **netting set compression**, **American Monte Carlo** for Bermudans.

---

## Data Requirements

- Trade terms and netting set mapping
- CSA parameters ([`collateral-netting-csa.md`](collateral-netting-csa))
- Market data and correlation matrices
- Counterparty credit curves for CVA linkage

---

## Example (ILLUSTRATIVE / SYNTHETIC)

5y receiver swap netting set, 10k paths:

| Time (y) | EE (\$mm) | PFE 95% (\$mm) |
|----------|-----------|----------------|
| 1 | 0.5 | 2.1 |
| 3 | 1.2 | 4.5 |
| 5 | 0.1 | 1.0 |

Peak EE mid-life — illustrative pattern for non-amortizing swap.

**Synthetic — not a limit recommendation.**

---

## Applications

- Counterparty credit limits
- CVA/FVA computation ([`xva-decomposition.md`](xva-decomposition))
- IM estimation (with MPOR)
- What-if for new trade incremental exposure

---

## Robber Baron Integration (PLANNED)

| Module | Role |
|--------|------|
| Exposure sim | MC profiles per netting set |
| Limit monitor | EPE/PFE vs policy |
| Incremental | New trade what-if |

---

## Floppydisk Inputs

- Trade repository
- CSA metadata
- Historical factor paths for validation

---

## Validation

- EE of cash trade = deterministic exposure
- Zero-vol limit: EE matches forward MTM positive part
- Compare to analytic swaption exposure benchmarks (**PLANNED**)
- Backtest PFE breaches (rare event statistics)

---

## Failure Modes

| Failure | Cause |
|---------|-------|
| Measure mismatch | \(\mathbb{Q}\) sim for \(\mathbb{P}\) limit |
| Stale vol/corr | Under-estimated PFE |
| Wrong netting | Gross vs net |
| Gap risk | MPOR not modeled |
| Wrong-way ignored | CVA understatement |

---

## Model Risk

- **Model correlation** in crisis exceeds calibration window.
- **Convergence:** too few paths → noisy PFE.
- **Product approximations:** American options on paths.

See [`../12-risk/model-risk.md`](12-risk/model-risk).

---

## Implementation Status

| Item | Status |
|------|--------|
| Documentation | **IMPLEMENTED** |
| Exposure engine | **PLANNED** |
| Regulatory SA-CCR | **NOT PLANNED** |

---

## Related Models

| Model | Link |
|-------|------|
| Collateral / CSA | [`collateral-netting-csa.md`](collateral-netting-csa) |
| XVA | [`xva-decomposition.md`](xva-decomposition) |
| Monte Carlo | [`../11-monte-carlo/`](11-monte-carlo/) |
| VaR / tail | [`../12-risk/var.md`](12-risk/var) |

---

## References

- Brigo, D., & Capponi, A. *Counterparty Credit Risk, Collateral and Funding*.
- Gregory, J. *The xVA Challenge*.
- BCBS SA-CCR and CVA frameworks (**EXTERNAL REFERENCE**).
- Pykhtin, M. (2011). Model foundations of the standardized approach for counterparty credit risk.
