# Random Processes

> **Status:** RESEARCH / PLANNED  
> **Brand:** Robber Baron  
> **Disclaimer:** Naming a process “random” does not excuse skipping measure, filtration, and parameter provenance.

---

## Simple View

**Random processes** (stochastic processes) are the mathematical objects behind simulated futures: sequences or continua of random states. This page is the conceptual twin of [stochastic-processes.md](11-monte-carlo/stochastic-processes)—leaning toward intuition, taxonomy, and research hygiene rather than SDE catalog detail.

If Monte Carlo is the camera, random processes are the weather systems you point it at.

> **IMPORTANT**
> Robber Baron evaluates strategies under explicit process laws (or empirical scenario measures). Vague “randomness” without a law cannot be validated.

---

## Practical View

### Taxonomy for lab speech

| Phrase | Meaning in-lab |
|--------|----------------|
| White noise | Uncorrelated shocks (discrete) |
| Random walk | Cumulative shocks |
| Martingale | Fair-game conditional expectation |
| Stationary process | Law invariant to time shift |
| Ergodic | Time averages ↔ ensemble averages (under conditions) |
| Marked point process | Events with sizes (jumps) |

```mermaid
flowchart TB
  Noise[Elementary noise] --> Build[Built process]
  Build --> Obs[Observed series / paths]
  Obs --> Func[Research functionals]
```

### Interface to ML

ML models may output:

- Parameters of a named process.  
- Residual bootstrap draws.  
- Direct multi-horizon sample paths.  
- Latent state transitions (regimes).

Each must map to a generator contract: dimension, horizon, calendar, and measure tag.

> **RESEARCH NOTE**
> Stationarity assumptions fail across regimes. Walk-forward research exists partly because ergodic slogans fail in finance.

> **WARNING**
> Bootstrapping paths without block structure can destroy autocorrelation and underestimate cluster risk.

---

## Mathematical View

A random process \(X:\mathcal{T}\times\Omega\to\mathbb{R}^d\). Finite-dimensional distributions \(\mathcal{L}(X_{t_1},\ldots,X_{t_m})\) characterize laws under mild conditions (Kolmogorov extension—with continuity caveats for path properties).

Filtration \(\mathcal{F}_t\) encodes information; trading rules must be adapted: decisions at \(t\) are \(\mathcal{F}_t\)-measurable. Violations are lookahead.

Itô calculus, semimartingales, and generators of Markov processes provide tools when models are continuous-time; discrete-time research can stay with conditional distributions \(X_{t+1}\mid X_t,\mathcal{I}_t\).

---

## Failure Modes

| Failure | Issue |
|---------|-------|
| Undefined law | Non-science |
| Non-adapted strategies | Lookahead |
| IID bootstrap on dependent data | Thin tails of risk |
| Mixing \(\mathbb{P}\) and \(\mathbb{Q}\) language | Confused metrics |
| Ergodicity rhetoric | Overconfident history |

---

## How Robber Baron Might Use This (PLANNED)

- Vocabulary alignment across forecast, MC, and risk docs.  
- Require process cards: family, params, measure, calendar.  
- Connect to [path-generation.md](11-monte-carlo/path-generation) for implementation.  
- Prefer explicit laws over metaphorical randomness.

Defined randomness ≠ profitability.

---

## Related

- [stochastic-processes.md](11-monte-carlo/stochastic-processes)  
- [brownian-motion.md](11-monte-carlo/brownian-motion)  
- [path-generation.md](11-monte-carlo/path-generation)  
- [ml-monte-carlo.md](11-monte-carlo/ml-monte-carlo)  
- [../05-time-series/regime-models.md](../05-time-series/regime-models.md)  
- [monte-carlo-overview.md](11-monte-carlo/monte-carlo-overview)  
