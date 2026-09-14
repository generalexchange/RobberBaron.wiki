# GS Quant — Scenarios & Stress (Study)

> **Status:** EXTERNAL REFERENCE / RESEARCH  
> **As of:** documentation pass 2026-09  
> **Affiliation:** Robber Baron is **not** affiliated with or endorsed by Goldman Sachs.  
> **Robber Baron:** [`../12-risk/scenario-analysis.md`](12-risk/scenario-analysis), [`../12-risk/stress-testing.md`](12-risk/stress-testing) — **PLANNED**.

---

## Simple View

A **scenario** is a coherent story about how markets move: "rates +100bp and equities −20% with widened credit spreads." Scenario engines apply those moves to a portfolio and **reprice or resimulate** outcomes.

Public GS Quant materials include scenario-style analytics as part of broader risk workflows. Robber Baron studies them to design **interpretable stress packs** alongside Monte Carlo tails—not to replicate every institutional shock library.

---

## Practical View

### Scenario taxonomy

| Type | Definition | Example | RB use |
|------|------------|---------|--------|
| Historical | Replay past window | GFC 2008 window | Narrative stress |
| Hypothetical | Hand-crafted shocks | Rates +200bp | Policy dialog |
| Sensitivity | Bump one factor | Spot +5% | Local risk |
| Monte Carlo draw | Sample from model | Tail path #417 | Distribution risk |
| Regime switch | Change dynamics law | Vol doubles | Model uncertainty |

```mermaid
flowchart LR
  SPEC[Scenario specification]
  SHOCK[Apply shocks to context]
  REPR[Reprice or resimulate]
  MET[Compute PnL risk metrics]
  SPEC --> SHOCK --> REPR --> MET
```

### Scenario specification fields (**PLANNED** RB schema)

| Field | Purpose |
|-------|---------|
| `scenario_id` | Stable name for reports |
| `as_of` | Base market date |
| `shocks` | Factor → move mapping |
| `sticky_rules` | Sticky strike/delta for vol |
| `reprice_mode` | Full vs approximate |
| `horizon` | Holding period assumption |
| `provenance` | Who authored, why |

### Historical vs hypothetical

| Aspect | Historical | Hypothetical |
|--------|------------|--------------|
| Credibility | "It happened" | "What if" |
| Data needs | Actual past paths | Model for unrealized combos |
| Joint moves | Empirical co-move | May need correlation stress |
| RB validation | Watch survivorship | Document assumptions |

See [`../14-backtesting/survivorship-bias.md`](14-backtesting/survivorship-bias).

### Factor shock libraries (conceptual)

Institutional libraries often organize shocks by:

- Equity beta buckets  
- Rate curve parallel / twist  
- FX pairs  
- Credit spread indices  
- Commodity curves  

Robber Baron **PLANNED**: small **curated** packs tied to strategy hypotheses—not 10,000 shocks nobody reads.

### Interaction with Monte Carlo

```mermaid
flowchart TB
  MC[Monte Carlo paths]
  SC[Scenario overlays]
  UNION[Combined risk report]
  MC --> UNION
  SC --> UNION
```

MC answers **distribution**; scenarios answer **named stories**. Both belong in [`../12-risk/risk-overview.md`](12-risk/risk-overview) constitution.

### Cross-asset consistency

Multi-asset scenarios must specify **ordering** when shocks interact:

1. FX translation  
2. Rate curve shift  
3. Equity spot  
4. Vol surface refit  
5. Credit spread  

Ambiguous ordering → ambiguous P&amp;L. Document in scenario spec (**PLANNED**).

---

## Deep View

### Conditional scenario P&amp;L

Let \(h\) be portfolio value function, \(c_0\) base context, \(s\) scenario shock:

\[
\Delta P\&L = h(c_0 \oplus s) - h(c_0)
\]

where \(\oplus\) denotes scenario composition operator (not necessarily additive in price space).

Linear approximations use greeks:

\[
\Delta P\&L \approx \Delta^\top \Delta S + \frac{1}{2} S^\top \Gamma \Delta S
\]

Document when RB reports use **full repricing** vs **delta-gamma** shortcuts.

### Correlation and copula stress

Stressing correlations requires maintaining positive semi-definite matrices. Methods (conceptual):

| Method | Idea |
|--------|------|
| Factor shock | Shock loadings, rebuild corr |
| Eigenvalue floor | Clip negative eigenvalues |
| Shrink to target | Toward constant correlation |

Record method in metadata for auditability.

### Reverse stress testing

Ask: **what scenario breaks the strategy?** Useful for research humility:

```text
  Forward stress: scenario → loss
  Reverse stress: loss threshold → find scenario (optimization search)
```

Robber Baron **CONCEPTUAL** extension beyond vanilla GS study.

### Scenario plurality vs data snooping

Mining historical windows until strategy fails is a form of multiple testing. Mitigate with:

- Pre-registration ([`../15-model-validation/quantitative-research-checklist.md`](15-model-validation/quantitative-research-checklist))  
- Holdout regimes  
- Simple scenario count limits  

---

## Platform vs local scenarios

Some hosted platforms ship **vendor scenario sets**. Robber Baron:

| Approach | Status |
|----------|--------|
| Public historical data scenarios | **PLANNED** |
| Proprietary GS scenario packs | **Do not import** |
| Marquee scenario APIs | **Out of scope** |

---

## Worked conceptual example

**Strategy:** equity call spread book.

| Scenario | Shocks | Expected insight |
|----------|--------|------------------|
| Spot −15% | Equity, vol +10 vol pts | Convexity pain |
| Vol crush | Vol −30% | Short vol exposure |
| Rate jump | +150bp | Discounting effect |

Run full repricing for nonlinear structures; delta-only for sanity check.

---

## Failure modes

| Failure | Consequence |
|---------|-------------|
| Stale as-of base | Fiction stress |
| Inconsistent vol rule | Arbitrary P&amp;L |
| Too many scenarios | Narrative noise |
| Scenario mining | Overfit "robustness" |

---

## See also

- [gs-quant-risk.md](gs-quant-risk)  
- [gs-quant-derivatives.md](gs-quant-derivatives)  
- [`../12-risk/stress-testing.md`](12-risk/stress-testing)  
- [`../11-monte-carlo/monte-carlo-overview.md`](11-monte-carlo/monte-carlo-overview)  
- [`../20-case-studies/the-perfect-backtest.md`](20-case-studies/the-perfect-backtest)
