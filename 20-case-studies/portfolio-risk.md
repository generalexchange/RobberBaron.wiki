# Case Study: Portfolio Risk

> **Status:** RESEARCH narrative  
> **As of:** documentation pass 2026-09

---

## QUESTION

How should multi-position research books be risked so that stacked “defined risk” options trades do not hide concentrated factor or tail exposure?

---

## DATA

- Positions across underlyings and expiries  
- Pathwise joint scenarios (correlation / factor structure)  
- Margin-like resource constraints (conceptual)  
- Liquidity multipliers under stress  

---

## HYPOTHESIS

Portfolio risk is not the sum of brochure max-losses. Dependence and path dynamics dominate when short premium accumulates.

---

## METHOD (PLANNED)

1. Simulate joint underlying paths (factor model or copula—assumptions explicit)  
2. Revalue positions pathwise  
3. Compute portfolio VaR/ES, drawdown, and concentration metrics  
4. Stress correlation → 1 scenarios and vol surface shocks  
5. Compare naive additive risk vs joint risk  

---

## FAILURE MODES

- Reporting per-trade max loss only  
- Assuming correlations stay at calm-market levels  
- Ignoring expiry clustering (gamma stack)  
- Treating hedges as perfect based on average beta  

---

## EVIDENCE STANDARD

Show a constructed book where trade-level risk looks fine but portfolio ES blows up under dependence stress. No live fund numbers required.

---

## CONCLUSION

Portfolio risk aggregation is mandatory before research results claim readiness for downstream consumption. See [`../12-risk/portfolio-risk.md`](../12-risk/portfolio-risk.md) and [`../13-portfolio/`](../13-portfolio/).
