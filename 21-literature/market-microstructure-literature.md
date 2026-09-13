# Market Microstructure Literature

> **Status:** RESEARCH survey  
> **As of:** documentation pass 2026-09

---

## Why it matters here

Robber Baron backtests without microstructure humility become “perfect backtests.” Literature on spreads, adverse selection, and limit-order books constrains fill models.

---

## Classic themes & pointers

| Theme | Representative anchors | Quality |
|-------|------------------------|---------|
| Bid–ask & trading costs | Roll (1984); numerous empirics | PRIMARY / PEER-REVIEWED |
| Adverse selection / glosten–milgrom style models | Glosten & Milgrom (1985) | PRIMARY |
| Market making inventory models | Ho & Stoll; Avellaneda–Stoikov practitioner/academic line | PRIMARY / PEER-REVIEWED |
| LOB dynamics | Cont, Stoikov, Talreja and follow-ons | PEER-REVIEWED |
| Empirical microstructure | Hasbrouck; O’Hara TEXTBOOK *Market Microstructure Theory* | TEXTBOOK / PEER-REVIEWED |

---

## Practical condensation for Robber Baron

1. Mid-mark fills overstate performance for short options and thin names  
2. Spread widens in stress—exactly when short premium hurts  
3. Latency and queue position matter for HFT claims (out of scope unless explicitly pursued)  
4. Corporate actions and auction prints need PIT handling  

---

## Open-source / data note

Tick data licensing is often restrictive. Do not assume redistributable samples exist in this repo (they do not as of 2026-09).

---

## Cross-links

- [`../03-market-data/market-microstructure.md`](../03-market-data/market-microstructure.md)  
- [`../20-case-studies/the-perfect-backtest.md`](../20-case-studies/the-perfect-backtest.md)  
