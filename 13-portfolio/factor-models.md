# Factor Models

> **Status:** RESEARCH / PLANNED  
> **Brand:** Robber Baron

---

## Simple View

**Factor models** explain returns with systematic components plus idiosyncratic residual. CAPM uses one market factor; Fama–French adds size/value (and later profitability/investment in extended models). They are research tools for attribution and construction constraints—not complete descriptions of option books.

---

## Practical View

### CAPM

\[
\mathbb{E}[r_i]-r_f = \beta_i\big(\mathbb{E}[r_m]-r_f\big).
\]

### Fama–French 3-factor (sketch)

\[
r_i-r_f = \alpha_i + \beta_m(r_m-r_f) + \beta_s\mathrm{SMB} + \beta_v\mathrm{HML} + \varepsilon_i.
\]

```mermaid
flowchart TB
  R[Asset returns] --> CAPM[CAPM]
  R --> FF[Fama-French]
  CAPM --> Attr[Attribution]
  FF --> Attr
  Attr --> Constr[Portfolio constraints]
```

> **WARNING**
> Significant historical \(\alpha\) in-sample is not a Robber Baron trading signal. Validation discipline still applies.

> **RESEARCH NOTE**
> For options strategies, factor models on **strategy P&amp;L series** may be more relevant than on the underlying alone—still fragile.

---

## Mathematical View

Exact factor model: \(r = B f + \varepsilon\) with \(\mathrm{Cov}(\varepsilon)\) diagonal (idealization). Approximate factor models allow weak residual correlation. Estimation: time-series regressions, cross-sectional, PCA statistical factors—each with different leakage and interpretation hazards.

---

## Related

- [factor-exposure.md](13-portfolio/factor-exposure)  
- [../12-risk/factor-risk.md](../12-risk/factor-risk.md)  
- [../12-risk/beta.md](../12-risk/beta.md)  
- [mean-variance.md](13-portfolio/mean-variance)  
