# Case Study: Covered Call

> **Status:** RESEARCH narrative  
> **As of:** documentation pass 2026-09

---

## QUESTION

Does overlaying short calls on a long underlying improve risk-adjusted research outcomes—or merely truncate upside in exchange for premium that is overstated after costs?

---

## DATA

- Underlying position basis and holding period  
- Call strikes/expiries considered  
- Dividend / corporate action assumptions  
- Assignment and early exercise policy for American calls  
- Tax/accounting ignored unless explicitly in scope (usually out)  

---

## HYPOTHESIS

Covered calls can be a coherent **income overlay** when the forecast distribution places limited mass above the strike *net of premium*, and when the researcher accepts capped upside.

---

## METHOD (PLANNED)

1. Jointly simulate underlying paths and option payoff  
2. Compare covered call vs stock-only vs partial-call overlays  
3. Report pathwise drawdowns and upside capture  
4. Stress bull trending regimes where overlay underperforms  

---

## FAILURE MODES

- Reporting yield without opportunity cost of missed rallies  
- Using last-print mid for short calls in stress  
- Ignoring dividend-driven early exercise  
- Stacking overlays until concentration risk is hidden  

---

## EVIDENCE STANDARD

Must show regimes where overlay loses to stock-only. If the study only shows sideways markets, it is incomplete.

---

## CONCLUSION

Covered calls are trade-offs, not free yield. Robber Baron should score them inside the full portfolio path, not as isolated “income.” See [`../10-strategies/covered-call.md`](../10-strategies/covered-call.md).
