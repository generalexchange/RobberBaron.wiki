# Deflated Sharpe Ratio

> **Status:** RESEARCH / CONCEPTUAL  
> **Implementation status:** **PLANNED**  
> **Brand:** Robber Baron  
> **Cross-links:** [`probability-of-backtest-overfitting.md`](probability-of-backtest-overfitting), [`whites-reality-check.md`](whites-reality-check), [`hansen-spa-test.md`](hansen-spa-test), [`backtest-overfitting-overview.md`](backtest-overfitting-overview)

---

## Executive Summary

The **Deflated Sharpe Ratio (DSR)**, in the **Bailey & López de Prado** framework, adjusts an observed Sharpe ratio for:

1. **Multiple testing** — many strategies or variants tried.
2. **Non-normality / fat tails** — skew and kurtosis of returns.
3. **Track record length** — shorter samples inflate apparent significance.

DSR is an **analytical haircut**, not a substitute for walk-forward OOS validation, transaction costs, or bootstrap tests (White, Hansen SPA). Robber Baron treats DSR as a **screening statistic** in the backtest overfitting toolkit.

> **CONCEPTUAL**  
> Report DSR alongside **trial count \(M\)** and **sample length \(T\)**. A positive DSR does **not** authorize live trading.

---

## Why Raw Sharpe Misleading

Observed Sharpe:

$$
\widehat{SR} = \frac{\bar{r}}{\hat{\sigma}_r}\sqrt{K}
$$

where \(K\) is observations per year (annualization factor).

Problems when selecting **max SR** over \(M\) trials:

| Issue | Effect |
|-------|--------|
| **Selection bias** | Max SR upward biased |
| **Non-normal returns** | SR variance formula wrong |
| **Short \(T\)** | \(\hat{\sigma}\) unstable |
| **Serial correlation** | Effective \(T\) smaller |
| **Zero-cost backtest** | SR exceeds deployable SR |

See: [`overfitting.md`](overfitting), [`../07-financial-machine-learning/multiple-testing.md`](07-financial-machine-learning/multiple-testing).

---

## Conceptual DSR Construction

Primary literature defines a **deflated** or **minimum track record length** framework. Conceptually:

1. Estimate **expected maximum Sharpe** under null that all strategies have zero alpha, given \(M\) trials and \(T\) observations.
2. Compare observed \(\widehat{SR}\) to this **null envelope**.
3. Produce **DSR** or associated **p-value** / **haircut threshold** indicating whether \(\widehat{SR}\) exceeds what luck could deliver.

### Haircut intuition

$$
SR_{\text{observed}} \xrightarrow{\text{deflate}} SR_{\text{deflated}} = f(\widehat{SR}, M, T, \text{skew}, \text{kurtosis})
$$

Exact closed forms appear in Bailey & López de Prado (2014) and textbook summaries—Robber Baron implementation will **cite pinned formula version** in code (**PLANNED**).

### Minimum Track Record Length (MTR)

Related concept: minimum \(T\) such that \(\widehat{SR}\) is significant at level \(\alpha\) given non-normality. Short track records fail **even when SR looks good**.

---

## Inputs Required (Honest Reporting)

| Input | Why it matters |
|-------|----------------|
| \(M\) — number of trials | Hidden trials invalidate deflation |
| \(T\) — sample length | SR variance scales with \(T\) |
| Skewness \(\gamma_1\) | Tail asymmetry |
| Excess kurtosis \(\gamma_2\) | Fat tails inflate max SR |
| Annualization \(K\) | Must match sampling frequency |
| Autocorrelation | May require effective \(T\) adjustment |

> **IMPORTANT**  
> \(M\) must include **all** variants tried in the research program, not only those in the slide deck.

---

## DSR vs. Bootstrap vs. PBO

| Tool | Type | Strength | Weakness |
|------|------|----------|----------|
| **DSR** | Analytical haircut | Fast screening | Formula assumptions |
| **White RC** | Bootstrap max test | Explicit null simulation | Needs loss series |
| **Hansen SPA** | Bootstrap studentized max | Benchmark-relative | Power / block length sensitivity |
| **PBO** | Combinatorial rank stability | IS/OOS reversal | Compute; split design |

Use **DSR early** to kill obvious mirages; use **bootstrap/PBO** for archival gates—[`backtest-overfitting-overview.md`](backtest-overfitting-overview).

---

## Failure Modes

| Failure | Consequence |
|---------|-------------|
| Underreported \(M\) | DSR falsely high |
| Sharpe on gross returns | Overstates edge |
| Daily SR on overlapping 20-day strategies | Dependence ignored |
| Ignoring regime change | Single-era SR inflated |
| DSR pass → skip costs | Deployment surprise |
| Treating DSR p-value as **proof** | Epistemic violation ([`../00-overview/philosophy.md`](00-overview/philosophy)) |

---

## Practical Thresholds (Conceptual — Not Robber Baron Policy)

Literature discusses significance of deflated statistics relative to standard normal or derived nulls. Robber Baron (**PLANNED**) will:

- Never hard-code "DSR > X → trade."
- Require **economic validation** tier for promotion ([`../15-model-validation/economic-validation.md`](15-model-validation/economic-validation)).
- Log \(M, T, \gamma_1, \gamma_2\) alongside DSR in research archive.

---

## Worked Shape (Illustrative — No Empirical Claims)

Researcher tries \(M=300\) daily strategies over \(T=2520\) days (~10 years). Best \(\widehat{SR}=1.8\). After deflation for \(M\) and kurtosis, \(SR_{\text{deflated}}\) corresponds to **marginal** significance. **Action:** extend OOS holdout; do not promote on IS max alone.

Numbers are ** pedagogical**, not from this repository.

---

## Robber Baron Integration (PLANNED)

```mermaid
flowchart TB
  TRIALS[Trial ledger M] --> SR[Per-strategy Sharpe series]
  SR --> MOM[Moments skew kurtosis]
  MOM --> DSR[Deflated Sharpe compute]
  DSR --> GATE{Screen pass?}
  GATE -->|No| ARCH1[Archive reject reason]
  GATE -->|Yes| SPA[Optional SPA / PBO]
  SPA --> ARCH2[Full integrity bundle]
```

| Artifact field | Stored |
|----------------|--------|
| `trials_attempted` | Integer \(M\) |
| `sharpe_observed` | Float |
| `sharpe_deflated` | Float |
| `formula_version` | Semver pin |
| `cost_model_id` | Execution assumptions |

**Implementation status:** **PLANNED**.

---

## Related Pages

- [`probability-of-backtest-overfitting.md`](probability-of-backtest-overfitting)  
- [`whites-reality-check.md`](whites-reality-check)  
- [`hansen-spa-test.md`](hansen-spa-test)  
- [`data-snooping.md`](data-snooping)  
- [`../12-risk/kelly.md`](12-risk/kelly) — do not plug inflated SR into Kelly  
- [`../28-goldman-sachs/gs-quant-backtesting.md`](28-goldman-sachs/gs-quant-backtesting) — external reference  

---

## References

- Bailey, D. H., & López de Prado, M. (2014). The deflated Sharpe ratio: Correcting for selection bias, backtest overfitting, and non-normality. *Journal of Portfolio Management*, 40(5), 94–107.
- Bailey, D. H., López de Prado, M., & Borwein, J. (2014). Pseudo-mathematics and financial charlatanism. *Notices of the AMS*.
- Lo, A. W. (2002). The statistics of Sharpe ratios. *Financial Analysts Journal* (SR variance under non-i.i.d.).
- Harvey, C. R., Liu, Y., & Zhu, H. (2016). ... and the cross-section of expected returns. *Review of Financial Studies*.
- López de Prado, M. (2018). *Advances in Financial Machine Learning*. Wiley. (TEXTBOOK)

---

## Status Block

| Field | Value |
|-------|-------|
| Brand | Robber Baron |
| Knowledge status | RESEARCH |
| Software status | PLANNED |
| Fabricated DSR leaderboard | Forbidden |

---

*Deflated Sharpe is a skeptic's scissors—use them before the equity curve becomes a story.*
