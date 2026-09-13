# Case Study: Cash-Secured Put

> **Status:** RESEARCH narrative  
> **As of:** documentation pass 2026-09

---

## QUESTION

When is selling a cash-secured put a disciplined way to express a constructive view—and when is it hidden leverage on downside tail risk?

---

## DATA

- Cash earmarked to cover assignment  
- Put strike/expiry and implied vol  
- Forecast distribution of underlying  
- Opportunity cost of reserved cash  
- Gap risk and liquidity at strike  

---

## HYPOTHESIS

A cash-secured put matches a view that combines (a) willingness to own at effective purchase price and (b) a probabilistic assessment that premium compensates for left-tail paths **under the research model**.

---

## METHOD (PLANNED)

1. Translate forecast \(\hat{F}\) into assignment probabilities and loss quantiles  
2. Monte Carlo short-put P&L including assignment stock paths afterward (if hold)  
3. Compare to limit buy orders / long stock / bullish debit structures  
4. Stress: correlated selloff + IV spike  

---

## FAILURE MODES

- Treating premium as “return on cash” without marking obligation risk  
- Sizing on average VIX days  
- Backtests that stop at expiry without post-assignment inventory risk  
- Ignoring margin/cash dual-use fantasies  

---

## EVIDENCE STANDARD

Report P&L and capital path including assignment scenarios. Yield-only tables are insufficient.

---

## CONCLUSION

Cash-secured puts are **contingent long inventory** plus short put convexity—not a savings account. See [`../10-strategies/cash-secured-put.md`](../10-strategies/cash-secured-put.md).
