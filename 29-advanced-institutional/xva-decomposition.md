# XVA Decomposition

> **Attribution:** Institutional practice (post-2008); academic (Brigo, Gregory, Burgard-Kjaer); **EXTERNAL REFERENCE**  
> **Status:** CONCEPTUAL / PLANNED integration  
> **Brand:** Robber Baron  
> **Cross-links:** [`counterparty-exposure-measures.md`](counterparty-exposure-measures), [`collateral-netting-csa.md`](collateral-netting-csa), [`reduced-form-credit-models.md`](reduced-form-credit-models), [`../12-risk/model-risk.md`](12-risk/model-risk)

---

## Executive Summary

**XVA** denotes valuation adjustments for **counterparty credit (CVA)**, **own credit (DVA)**, **funding (FVA)**, **margin (MVA)**, and **capital (KVA)**. Definitions and **sign conventions are not universal** across banks — Robber Baron documents **conceptual decompositions** only, not a proprietary desk model.

> **IMPORTANT**  
> XVA is **not investment advice**. Accounting (IFRS 13) vs management vs regulatory views differ.

---

## Why It Matters

1. **Fair value** of uncollateralized OTC includes credit and funding.
2. **Desk P&amp;L** attribution separates XVA from market risk.
3. **Collateral and CSA** dramatically change XVA magnitudes.
4. **Model risk** is extreme — double-counting and sign debates persist.

---

## Historical Context

| Era | Development |
|-----|-------------|
| Pre-2008 | CVA often ignored or simplified |
| 2008 | Lehman — CVA losses crystallize |
| 2010+ | Basel III CVA capital |
| 2012+ | FVA debate (funding valuation adjustment) |
| 2015+ | MVA for bilateral IM |
| 2010s+ | KVA — cost of capital |

---

## Mathematical Foundation

### Risk-neutral expectation form (sketch)

Total adjustment to **risk-free PV** \(V^{\mathrm{RF}}\):

$$
V^{\mathrm{adjusted}} = V^{\mathrm{RF}} + \mathrm{CVA} + \mathrm{DVA} + \mathrm{FVA} + \mathrm{MVA} + \mathrm{KVA} + \cdots
$$

**Sign conventions below are ONE common desk convention — verify per system.**

### CVA (credit valuation adjustment)

**Cost** of counterparty default on positive exposure:

$$
\mathrm{CVA} = -\mathbb{E}\left[ \int_0^T \mathrm{LGD}_{\mathrm{CP}} \cdot E_t \cdot d\mathbf{1}_{\tau_{\mathrm{CP}} \leq t} \right]
$$

Reduced-form discrete approximation on dates \(t_j\):

$$
\mathrm{CVA} \approx -\sum_j \mathrm{LGD}_{\mathrm{CP}} \cdot \mathrm{EE}(t_{j-1}) \cdot P(t_{j-1}, t_j) \cdot \mathbb{P}(\tau \in (t_{j-1}, t_j])
$$

**Sign (common):** **negative** to asset (reduces value when CP can default).

From **bank asset view** (long receivable): CVA is **cost** → subtract from PV.

### DVA (debit valuation adjustment)

**Benefit** from own default on negative exposure:

$$
\mathrm{DVA} = -\mathbb{E}\left[ \int_0^T \mathrm{LGD}_{\mathrm{self}} \cdot E_t^- \cdot d\mathbf{1}_{\tau_{\mathrm{self}} \leq t} \right]
$$

**Sign (common):** **positive** when own credit worsens (controversial — **own credit P&amp;L**).

**Accounting tension:** DVA increases liability value as bank credit deteriorates.

### FVA (funding valuation adjustment)

Cost/benefit of **funding** uncollateralized MTM:

$$
\mathrm{FVA} = \mathbb{E}\left[ \int_0^T s_f(t) \cdot V_t^+ \, dt \right] - \mathbb{E}\left[ \int_0^T s_b(t) \cdot V_t^- \, dt \right]
$$

where \(s_f\) is **funding spread**, \(s_b\) is **benefit rate** on receivables — **definitions vary**.

**Sign:** typically **negative** to uncollateralized receiver (funding cost).

Links: [`repo-securities-lending.md`](repo-securities-lending), [`collateral-netting-csa.md`](collateral-netting-csa).

### MVA (margin valuation adjustment)

Cost of **posting initial margin** (IM):

$$
\mathrm{MVA} = \mathbb{E}\left[ \int_0^T s_f(t) \cdot \mathrm{IM}_t \, dt \right]
$$

**Sign (common):** **negative** ( funding cost on posted IM ).

IM modeled via SIMM ([`isda-simm-conceptual.md`](isda-simm-conceptual)) or schedules.

### KVA (capital valuation adjustment)

Cost of **regulatory/economic capital** held against XVA/CVA risk:

$$
\mathrm{KVA} = \mathbb{E}\left[ \int_0^T c \cdot K_t \cdot \gamma \, dt \right]
$$

where \(c\) is cost of capital, \(K_t\) is capital requirement, \(\gamma\) utilization — **highly institution-specific**.

```mermaid
flowchart TB
  RF[Risk-free PV V RF] --> ADJ[Adjustments]
  ADJ --> CVA[CVA counterparty default]
  ADJ --> DVA[DVA own default]
  ADJ --> FVA[FVA funding spreads]
  ADJ --> MVA[MVA IM funding]
  ADJ --> KVA[KVA capital cost]
  CVA --> TOTAL[Adjusted fair value]
  DVA --> TOTAL
  FVA --> TOTAL
  MVA --> TOTAL
  KVA --> TOTAL
  EE[Exposure EE PFE] --> CVA
  EE --> DVA
  CSA[CSA collateral] --> EE
  CSA --> FVA
  IM[SIMM IM] --> MVA
```

### Sign convention summary (ONE convention — NOT universal)

| Adjustment | Typical sign to asset (bank long MTM) | Interpretation |
|------------|--------------------------------------|----------------|
| CVA | Negative | CP default cost |
| DVA | Positive when own CDS widens | Own default benefit |
| FVA | Negative if funding MTM+ | Funding drag |
| MVA | Negative | IM funding cost |
| KVA | Negative | Capital hurdle |

> **WARNING**  
> Some systems embed CVA in **adjusted discount curve**; others as separate term. **Double-counting** with FVA is a known model risk.

---

## Variable Definitions

| Symbol | Description |
|--------|-------------|
| \(V^{\mathrm{RF}}\) | Risk-free (OIS) PV |
| \(E_t, E_t^-\) | Positive/negative exposure |
| \(\mathrm{LGD}\) | Loss given default |
| \(\tau\) | Default time |
| \(s_f\) | Funding spread |
| \(\mathrm{IM}_t\) | Initial margin |
| \(K_t\) | Capital requirement |

---

## Assumptions

1. **Reduced-form** default for CVA/DVA ([`reduced-form-credit-models.md`](reduced-form-credit-models)).
2. **Independence** of exposure and default (unless wrong-way model added).
3. **Collateral rules** deterministic given path.
4. **Funding curve** observable or assumed — **debated**.

---

## Intuition

- **CVA:** insurance premium you should have paid for CP credit.
- **DVA:** bizarre accounting — own credit affects liability value.
- **FVA:** cost of repo/funding the uncollateralized positive MTM.
- **MVA:** cost of posting SIMM cash/securities.
- **KVA:** shareholders demand return on capital trapped by regulation.

**Fully collateralized** CSA → CVA/FVA → 0; MVA may remain.

---

## Aggregation Levels

| Level | Scope |
|-------|-------|
| Trade | Per instrument (often not additive for CVA) |
| Netting set | Correct aggregation unit |
| Counterparty | Sum netting sets |
| Portfolio | Diversification of CVA (careful) |

---

## Numerical Implementation

> **PLANNED**

| Task | Method |
|------|--------|
| Exposure | MC profiles ([`counterparty-exposure-measures.md`](counterparty-exposure-measures)) |
| CVA/DVA | Pathwise or direct simulation |
| FVA/MVA | Funding curve integration |
| Wrong-way | Correlate factors with hazard |

---

## Data Requirements

- Counterparty and own credit curves
- Funding/spread curves
- CSA terms
- IM schedules or SIMM inputs
- Correlation for wrong-way

---

## Example (ILLUSTRATIVE / SYNTHETIC)

Uncollateralized 5y swap, positive MTM \$1mm, CP hazard implies ~200bp CVA cost order **\$20k** (rough sketch); DVA on negative MTM mirror; FVA adds funding spread × exposure × duration.

**Illustrative magnitudes only — not valuation.**

---

## Applications

- Fair value accounting disclosure
- Counterparty selection / CSA negotiation
- Hedging CVA with CDS on CP
- Research on funding arbitrage (academic)

---

## Robber Baron Integration (PLANNED)

| Module | Role |
|--------|------|
| XVA literacy | Sign convention docs in code |
| Scenario | CVA stress with hazard bumps |
| **NOT** | Production XVA desk |

---

## Floppydisk Inputs

- Credit curves
- CSA metadata
- Funding spread proxies

---

## Validation

- Zero hazard → CVA = 0
- Full collateral → exposure = 0 → CVA = 0
- Symmetry checks on toy books
- Compare MC vs analytic for vanilla

---

## Failure Modes

| Failure | Cause |
|---------|-------|
| Double-count FVA/CVA | Overlapping adjustments |
| Sign flip | Asset vs liability view |
| DVA controversy | Own credit P&amp;L |
| Wrong measure | \(\mathbb{Q}\) vs \(\mathbb{P}\) for capital |
| Netting error | CVA not additive on trades |

---

## Model Risk

| Risk | Severity |
|------|----------|
| Definition heterogeneity | **High** |
| FVA existence debate | Conceptual |
| Wrong-way | High in crisis |
| KVA non-standard | Reporting noise |

See [`../12-risk/model-risk.md`](12-risk/model-risk), [`../15-model-validation/stress-testing.md`](15-model-validation/stress-testing).

---

## Implementation Status

| Item | Status |
|------|--------|
| Documentation | **IMPLEMENTED** |
| XVA engine | **PLANNED** / research literacy |
| Accounting policy | **OUT OF SCOPE** |

---

## Related Models

| Model | Link |
|-------|------|
| Exposure | [`counterparty-exposure-measures.md`](counterparty-exposure-measures) |
| CSA | [`collateral-netting-csa.md`](collateral-netting-csa) |
| Reduced-form credit | [`reduced-form-credit-models.md`](reduced-form-credit-models) |
| SIMM / MVA | [`isda-simm-conceptual.md`](isda-simm-conceptual) |
| Repo / funding | [`repo-securities-lending.md`](repo-securities-lending) |

---

## References

- Gregory, J. *The xVA Challenge*.
- Brigo, D., Morini, M., & Pallavicini, A. *Counterparty Credit Risk, Collateral and Funding*.
- Burgard, C., & Kjaer, P. (2011). Partial differential equation representations of derivatives with bilateral counterparty risk and funding costs.
- BCBS CVA capital framework (**EXTERNAL REFERENCE**).
