# Model Risk

> **Status:** RESEARCH / PLANNED  
> **Brand:** Robber Baron  
> **Disclaimer:** Acknowledging model risk is epistemic hygiene—not a free pass to ignore quantification.

---

## Simple View

**Model risk** is the hazard that your equations, generators, estimators, or software are wrong in ways that matter. You can have tiny Monte Carlo error and enormous model error. Robber Baron’s entire posture—forecast distributions, walk-forward, stress, baselines—exists partly to keep model risk visible.

> **IMPORTANT**
> Model risk includes coding bugs, wrong measures (\(\mathbb{P}\) vs \(\mathbb{Q}\)), bad data joins, and overconfident ML—not only “wrong σ.”

---

## Practical View

### Sources

| Source | Example |
|--------|---------|
| Specification | GBM vs jump-diffusion |
| Estimation | Unstable \(\mu\), overfit ML |
| Measure mix-up | Pricing drifts in forecast ES |
| Implementation | Off-by-one expiry, sign errors |
| Data | Lookahead, survivorship |
| Governance | Undocumented versions |

```mermaid
flowchart LR
  Spec[Specification] --> Out[Research outputs]
  Est[Estimation] --> Out
  Code[Implementation] --> Out
  Data[Data PIT] --> Out
  Out --> Challenge[Challenge with rivals]
```

### Lab mitigations (PLANNED)

1. Always run at least two generators for material claims.  
2. Baseline simple models beside complex ones.  
3. Parameter LHS / sensitivity sweeps.  
4. Independent reimplementation spot checks for critical payoffs.  
5. Experiment registry with model cards.

> **WARNING**
> Ensemble-averaging many bad models does not conjure truth—it can launder uncertainty into false consensus.

> **RESEARCH NOTE**
> ADR-008: ML as forecast, not oracle—is itself a model-risk control on narrative misuse.

---

## Mathematical View

Let true functional be \(\mu^\star=\mathbb{E}_{P^\star}[g]\). You compute \(\hat\mu\) under \(P_\theta\). Error decomposes schematically:

\[
\hat\mu-\mu^\star
=
\big(\hat\mu-\mu(P_\theta)\big)
+
\big(\mu(P_\theta)-\mu^\star\big).
\]

First term: statistical / MC. Second: model bias. Only the first shrinks routinely with \(K\).

Bayesian / multi-model approaches put priors on \(\theta\) or model index \(m\); still sensitive to that meta-model.

---

## Failure Modes

| Failure | Issue |
|---------|-------|
| Single-model dashboards | Hidden fragility |
| Ignoring code risk | Silent wrong Π |
| Silent measure mix | Philosophical error |
| Overtrust calibration | In-sample fit ≠ dynamics |
| No challenger models | Confirmation bias |

---

## How Robber Baron Might Use This (PLANNED)

- Model cards mandatory on ResearchResults.  
- Challenger generators and baselines in evaluation harness.  
- Tie to [sensitivity-analysis.md](12-risk/sensitivity-analysis) and [../11-monte-carlo/latin-hypercube.md](../11-monte-carlo/latin-hypercube.md).  
- Treat verification badges as process quality—not profitability.

Model humility ≠ profitability.

---

## Related

- [sensitivity-analysis.md](12-risk/sensitivity-analysis)  
- [stress-testing.md](12-risk/stress-testing)  
- [../11-monte-carlo/monte-carlo-overview.md](../11-monte-carlo/monte-carlo-overview.md)  
- [../01-architecture/adr/ADR-008-ml-as-forecast-not-trade-oracle.md](../01-architecture/adr/ADR-008-ml-as-forecast-not-trade-oracle.md)  
- [risk-overview.md](12-risk/risk-overview)  
