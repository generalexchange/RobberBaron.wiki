# Financial Machine Learning Literature

> **Status:** RESEARCH survey  
> **As of:** documentation pass 2026-09

---

## Distinguish book vs papers (López de Prado)

| Source | Type | Themes Robber Baron cares about |
|--------|------|----------------------------------|
| López de Prado (2018), *Advances in Financial Machine Learning* | BOOK / PRACTITIONER MONOGRAPH | Triple-barrier labels, meta-labeling, purged CV, embargo, fractional differentiation discussions |
| López de Prado (2020), *Machine Learning for Asset Managers* | BOOK | Covariance cleaning, allocation + ML |
| López de Prado papers / SSRN WPs on related topics | PEER-REVIEWED or WORKING-PAPER (check each) | Cite specifically; do not blur into “the book says” |

Robber Baron adopts **methodological warnings** (leakage, overlapping labels, dishonest CV) as RESEARCH policy. It does **not** copy proprietary code or reproduce book chapters.

---

## Backtest skepticism

Harvey, Liu & Zhu (2016), “… and the Cross-Section of Expected Returns” and related work highlight multiple testing in empirics. **Quality:** PEER-REVIEWED. Complements Bailey et al. / López de Prado discussions on backtest overfitting (verify exact citations per use).

---

## Labeling & barriers

Triple-barrier and path-dependent labels address the mismatch between fixed-horizon returns and trading economics. Treat as a design pattern to evaluate—not as mandated dogma.

---

## Drift & monitoring

Concept drift literature in ML plus practitioner model-risk notes inform ongoing monitoring after a model is “validated.”

---

## Causality vs prediction

Financial ML often needs predictive systems under nonstationarity; causal identification is a higher bar. Robber Baron docs should label claims accordingly ([`../07-financial-machine-learning/causality-vs-prediction.md`](../07-financial-machine-learning/causality-vs-prediction.md)).

---

## Takeaway

Financial ML literature’s highest value to this project is **integrity engineering**: splits, labels, leakage tests—not architecture fashion.
