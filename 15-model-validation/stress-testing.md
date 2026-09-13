# Stress Testing (Validation)

> **Status:** RESEARCH / PLANNED. Implementation status: **PLANNED**.  
> **Brand:** Robber Baron  
> **Companions:** [`../12-risk/stress-testing.md`](../12-risk/stress-testing.md), [`../12-risk/scenario-analysis.md`](../12-risk/scenario-analysis.md), [`robustness.md`](15-model-validation/robustness)

---

## Simple View

**Stress testing** evaluates models and strategies under adverse or rare scenarios—historical crises, hypothetical shocks, and model-implied tails—without pretending the stress set is complete.

---

## Practical View

### Families

| Family | Examples |
|--------|----------|
| Historical replay | 2008, 2020 crash window (PIT!) |
| Hypothetical | Rate +200bp, vol ×2, liquidity drought |
| Model-based | Tail draws from MC under stressed params |
| Assumption stress | Costs ×k, latency ×k |

### Discipline

- Pre-declare stress catalog version  
- Do not add stresses only until the strategy “survives” for marketing  
- Report failures prominently  

> **RESEARCH NOTE**
> Surviving a stress catalog is not insurance. The next crisis is not in the catalog.

---

## Mathematical View

Scenarios \(\{\omega^{(s)}\}\) induce functionals \(\Phi_s = \Phi(\pi; \omega^{(s)})\). Risk appetite constraints may require \(\Phi_s \ge \Phi_{\min}\) for all \(s\in\mathcal{S}\) or for a weighted subset. MC stress can warp measures \(\mathbb{P}\to\mathbb{P}'\).

---

## Robber Baron use case (PLANNED)

**Intent:** Stress panel required for strategy promotion beyond low tiers; shared catalog with risk engine.

**Implementation status:** **PLANNED**.

---

## Related pages

- [`../11-monte-carlo/`](../11-monte-carlo/)  
- [`economic-validation.md`](15-model-validation/economic-validation)  

---

*Break it on purpose before the market does.*
