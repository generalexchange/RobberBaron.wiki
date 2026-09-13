# Foundational Books

> **Status:** RESEARCH bibliography notes  
> **As of:** documentation pass 2026-09  
> Summaries in original language; no chapter reproduction.

---

## Derivatives & continuous-time finance

| Work | Quality | Robber Baron relevance |
|------|---------|------------------------|
| Hull, J. — *Options, Futures, and Other Derivatives* (various editions) | TEXTBOOK | Pedagogy for payoffs, greeks, standard models |
| Wilmott, P. — *Paul Wilmott on Quantitative Finance* | TEXTBOOK / PRACTITIONER | Broad methods intuition; verify editions |
| Shreve, S. — *Stochastic Calculus for Finance I/II* | TEXTBOOK | Rigorous discrete then continuous foundation |
| Duffie, D. — *Dynamic Asset Pricing Theory* | MONOGRAPH | Equilibrium/arbitrage pricing depth |
| Gatheral, J. — *The Volatility Surface* | MONOGRAPH | Smile/surface modeling practice |
| Joshi, M. — *The Concepts and Practice of Mathematical Finance* | TEXTBOOK | Bridging math and implementation mindset |

**Summary notes:** Hull remains the common onboarding TEXTBOOK for structures and Black–Scholes-style reasoning. Shreve supplies measure-theoretic clarity useful when MC and pricing measures diverge. Gatheral focuses on how implied vol surfaces behave—critical for options research beyond flat-vol toys.

---

## Monte Carlo & computational methods

| Work | Quality | Relevance |
|------|---------|-----------|
| Glasserman, P. — *Monte Carlo Methods in Financial Engineering* | MONOGRAPH | Canonical MC for pricing, Greeks, VR |
| Asmussen, S. & Glynn, P. — *Stochastic Simulation* | MONOGRAPH | Broader simulation theory |

**Summary notes:** Glasserman is the default reference when designing path estimators, likelihood ratio/pathwise Greeks, and variance reduction—aligned with ADR-007’s uncertainty-engine stance.

---

## Risk & portfolio

| Work | Quality | Relevance |
|------|---------|-----------|
| Markowitz, H. — *Portfolio Selection* (1952 paper; book expansions) | PRIMARY / TEXTBOOK lineage | Mean-variance baseline |
| Sharpe, W. — capital market line / ratio literature | PRIMARY | Performance ratios vocabulary |
| McNeil, A., Frey, R., Embrechts, P. — *Quantitative Risk Management* | TEXTBOOK / MONOGRAPH | VaR/ES, dependence, extremes |
| Litterman et al. / factor risk practitioner texts | PRACTITIONER | Factor thinking; verify editions/licenses if quoting |

---

## Econometrics & volatility

| Work | Quality | Relevance |
|------|---------|-----------|
| Hamilton, J. — *Time Series Analysis* | TEXTBOOK | Regime and state-space literacy |
| Tsay, R. — *Analysis of Financial Time Series* | TEXTBOOK | Applied financial TS |
| Campbell, Lo, MacKinlay — *The Econometrics of Financial Markets* | TEXTBOOK | Classic empirical asset pricing econometrics |

---

## Machine learning & financial ML

| Work | Quality | Relevance |
|------|---------|-----------|
| Hastie, Tibshirani, Friedman — *The Elements of Statistical Learning* | TEXTBOOK | Classical ML math |
| Bishop, C. — *Pattern Recognition and Machine Learning* | TEXTBOOK | Probabilistic ML view |
| Goodfellow, Bengio, Courville — *Deep Learning* | TEXTBOOK | Deep nets foundations |
| López de Prado, M. — *Advances in Financial Machine Learning* (2018) | PRACTITIONER / MONOGRAPH | Labels, purge/embargo, meta-labeling themes—**book**, distinct from his papers |
| López de Prado, M. — *Machine Learning for Asset Managers* | PRACTITIONER / MONOGRAPH | Portfolio/ML intersection |

**Summary notes:** Distinguish López de Prado **books** (implementation-oriented recipes and warnings) from **peer-reviewed / WP papers** on related topics. Robber Baron adopts methodological cautions (leakage, CV) as RESEARCH discipline—not as copied code or prose.

---

## Stochastic vol / rates (selected)

| Work | Quality | Relevance |
|------|---------|-----------|
| Hagan et al. lineage via SABR papers + practitioner books | PRIMARY papers + PRACTITIONER books | Smile parameterization |
| Brigo & Mercurio — *Interest Rate Models* | MONOGRAPH | Rates/HJM-adjacent depth if fixed income enters scope |

---

## Usage rule

Cite edition/year when implementing. Do not paste long excerpts. Prefer linking concepts to Robber Baron modules in [`../19-developer/code-to-documentation-mapping.md`](../19-developer/code-to-documentation-mapping.md).
