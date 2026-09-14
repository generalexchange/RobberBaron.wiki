# Merton Jump-Diffusion Model

> **Attribution:** Academic models (Merton 1976)  
> **Status:** CONCEPTUAL / PLANNED integration  
> **Brand:** Robber Baron  
> **Cross-links:** [`../11-monte-carlo/geometric-brownian-motion.md`](11-monte-carlo/geometric-brownian-motion), [`heston-model.md`](heston-model), [`../09-options/volatility-smile.md`](09-options/volatility-smile)

---

## Executive Summary

**Merton's jump-diffusion** extends geometric Brownian motion with **Poisson jumps** in the log-price, capturing ** sudden discontinuous moves** (earnings, macro shocks) while retaining ** tractable option pricing** via series expansions. It competes with **Heston SV** and **local vol** for smile fitting — each emphasizes different failure modes of Black–Scholes.

---

## Why It Matters

Equity returns exhibit **fat tails** and **jump risk**. Merton (1976) provides:

1. **Closed-form-ish** European option prices (infinite Poisson sum).
2. **Intuitive** separation of diffusive vs jump variance.
3. **Stress** scenarios with explicit jump sizes.

---

## Historical Context

| Year | Milestone |
|------|-----------|
| 1976 | Merton, *Journal of Financial Economics* |
| 1990s+ | Kou double-exponential jumps, Bates (SV+jumps) |
| Today | Used in risk management and exotic MC engines |

---

## Mathematical Foundation

### SDE (under \(\mathbb{Q}\))

$$
\frac{dS_t}{S_t} = (\mu - \lambda k) \, dt + \sigma \, dW_t + (J - 1) \, dN_t
$$

| Term | Meaning |
|------|---------|
| \(\sigma\) | Diffusion volatility |
| \(N_t\) | Poisson process, intensity \(\lambda\) |
| \(J\) | Jump multiplier; often \(\ln J \sim \mathcal{N}(\mu_J, \sigma_J^2)\) |
| \(k = \mathbb{E}[J - 1]\) | Compensator for martingale adjustment |

Log jump: \(Y = \ln J \sim \mathcal{N}(\mu_J, \sigma_J^2)\).

### Option pricing (sketch)

Price as weighted sum over \(n\) jumps by time \(T\):

$$
C = \sum_{n=0}^{\infty} P(N_T = n) \cdot C_{\mathrm{BS}}(S, K, T, r, \sigma_n, \ldots)
$$

with adjusted variance mixing diffusive and jump contributions.

---

## Comparison Table: BS vs Merton vs Heston

| Feature | Black–Scholes | Merton JD | Heston SV |
|---------|---------------|-----------|-----------|
| Vol dynamics | Constant | Constant + jumps | Stochastic continuous vol |
| Tail behavior | Thin (lognormal) | Fat (jump tails) | Fat (vol clustering) |
| Smile fit | Poor | Short-dated skew OK | Skew via \(\rho\) |
| Parameters | 1 vol | \(\sigma, \lambda, \mu_J, \sigma_J\) | \(\kappa, \theta, \xi, \rho, v_0\) |
| Path simulation | Easy | Poisson + diffusion | CIR variance |
| Crisis behavior | Underestimates gaps | Explicit jumps | Vol spikes |

> **RESEARCH NOTE**  
> **Bates model** combines Heston + jumps — common institutional extension (**CONCEPTUAL** here).

---

## Variable Definitions

| Symbol | Description |
|--------|-------------|
| \(\lambda\) | Jump intensity (jumps per year) |
| \(\mu_J, \sigma_J\) | Log-jump mean and std |
| \(\sigma\) | Diffusive volatility |
| \(N_t\) | Poisson jump count |

---

## Assumptions

1. **Independent** jumps, Poisson arrivals.
2. **IID jump sizes** (lognormal or double-exponential variants).
3. **Constant parameters** (time-homogeneous).
4. **No jump risk premium** separation in basic form (extensions add premiums).

---

## Intuition

```mermaid
flowchart TB
  DIFF[Continuous diffusion sigma] --> ST[Stock path]
  JUMP[Poisson jumps lambda mu_J sigma_J] --> ST
  ST --> OPT[Option prices / smile]
```

Short-dated OTM puts often need **jump mass** or **SV** — BS alone fails.

---

## Numerical Implementation

> **PLANNED**

| Method | Use |
|--------|-----|
| Series truncation | Fast European prices |
| Monte Carlo | Path-dependent, American |
| FFT | Density convolution approaches |

Simulate: between jumps, GBM; at jump times, multiply by \(J\).

Link [`../11-monte-carlo/`](11-monte-carlo/), [`numerical-methods.md`](numerical-methods).

---

## Calibration

- Match **short-dated skew** and **term structure** of IV
- Joint estimation with SV (Bates) increases identifiability challenges
- Regularize \(\lambda\) — overfitting common

See [`../09-options/calibration.md`](09-options/calibration).

---

## Data Requirements

- Option surface by expiry/strike
- Historical jump detection for priors (Lee–Mykland tests, **RESEARCH**)

---

## Example (ILLUSTRATIVE / SYNTHETIC)

| Param | Value |
|-------|-------|
| \(\sigma\) | 15% |
| \(\lambda\) | 2 jumps/year |
| \(\mu_J\) | -5% |
| \(\sigma_J\) | 3% |

Expect **left skew** in short-dated puts vs BS with same diffusive vol.

---

## Applications

- Equity index risk scenarios
- Earnings event modeling
- Fat-tail VaR (**RESEARCH** — not naive Gaussian VaR)
- MC for structured products

---

## Robber Baron Integration (PLANNED)

| Module | Role |
|--------|------|
| Jump-augmented MC | Scenario library |
| Options | Compare JD vs Heston fit quality |
| Risk | Tail metrics on jump-diffusion paths |

---

## Floppydisk Inputs

- Option chains PIT
- Historical returns for jump priors

---

## Validation

- Reprice vanillas vs market
- MC vs series price agreement
- Out-of-sample jump forecast humility (hard problem)

---

## Failure Modes

| Failure | Cause |
|---------|-------|
| Too many jumps | Overfit wings |
| Too few jumps | BS-equivalent behavior |
| Static \(\lambda\) | Event clustering missed |
| Jump + SV confusion | Non-identifiable parameters |

---

## Model Risk

- **Jump risk premium** not observable directly.
- **Model multiplicity** — many calibrations fit same slice.
- **Discontinuities** break local vol assumptions ([`dupire-local-volatility.md`](dupire-local-volatility)).

---

## Implementation Status

| Item | Status |
|------|--------|
| Documentation | **IMPLEMENTED** |
| Jump-diffusion pricer | **PLANNED** |

---

## Related Models

| Model | Link |
|-------|------|
| Heston | [`heston-model.md`](heston-model) |
| GBM | [`../11-monte-carlo/geometric-brownian-motion.md`](11-monte-carlo/geometric-brownian-motion) |
| EVT | [`../09-options/extreme-value-theory.md`](09-options/extreme-value-theory) |

---

## References

- Merton, R. C. (1976). Option pricing when underlying stock returns are discontinuous.
- Bates, D. S. (1996). Jumps and stochastic volatility.
- Kou, S. G. (2002). A jump-diffusion model for option pricing.
