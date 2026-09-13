# Financial Benchmarks

> **Status:** RESEARCH / PLANNED. Implementation status: **PLANNED**.  
> **Brand:** Robber Baron  
> **Companions:** [`benchmark-suite.md`](16-research/benchmark-suite), [`../03-market-data/`](../03-market-data/), [`../07-financial-machine-learning/`](../07-financial-machine-learning/)

---

## Simple View

**Financial benchmarks** are domain tasks that reflect market prediction and decision problems: distributional forecasts, ranking, volatility, options-relevant quantities, and constrained strategy evaluation—always under PIT and cost discipline.

---

## Practical View — Candidate task families (PLANNED)

| Family | Example target |
|--------|----------------|
| Return distribution | CRPS on \(r_{t+h}\) |
| Direction / quantiles | Calibration-aware |
| Realized vol | Horizon-matched |
| Cross-sectional ranking | IC with embargo |
| Options surface aux | Restricted research tasks |
| Strategy net PnL | Vs baselines with costs |

No leaderboard numbers are claimed in this repo—there is no engine yet.

> **IMPORTANT**
> External academic leaderboards may inspire tasks; copying them without PIT/cost adaptation is insufficient for Robber Baron claims.

---

## Mathematical View

Each task specifies law of evaluation data, admissible info sets, and score \(S\). Contamination of info sets invalidates \(S\).

---

## Related pages

- [`../15-model-validation/calibration.md`](../15-model-validation/calibration.md)  
- [`../14-backtesting/transaction-costs.md`](../14-backtesting/transaction-costs.md)  

---

*Finance benchmarks without frictions are toy exams.*
