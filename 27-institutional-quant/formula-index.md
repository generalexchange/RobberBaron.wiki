# Formula Index — Institutional Quant

> **Attribution:** Robber Baron research implementations (index); formulas attributed per model  
> **Status:** IMPLEMENTED (documentation index)  
> **Brand:** Robber Baron  
> **Cross-links:** [`README.md`](README), [`institutional-model-map.md`](institutional-model-map)

---

## Executive Summary

Master index of **key equations** across Section 27. Each entry includes: **name**, **formula**, **variables**, **assumptions**, **page link**, and **implementation status**. Use for quick lookup—not as a substitute for full model context.

> **IMPORTANT**  
> Convention choices (continuous vs discrete, measure, day count) vary by desk. Robber Baron artifacts must **pin conventions** per run.

---

## Index by Domain

### Portfolio & Optimization

#### Black-Litterman equilibrium {#black-litterman-equilibrium}

| Field | Content |
|-------|---------|
| **Name** | Implied equilibrium returns |
| **Formula** | $$\Pi = \delta \Sigma w_{\mathrm{mkt}}$$ |
| **Variables** | \(\delta\) risk aversion; \(\Sigma\) cov; \(w_{\mathrm{mkt}}\) market weights |
| **Assumptions** | Mean-variance equilibrium; known \(\Sigma\) |
| **Page** | [`black-litterman.md`](black-litterman) |
| **Status** | PLANNED |

#### Black-Litterman posterior {#black-litterman}

| Field | Content |
|-------|---------|
| **Name** | Posterior expected returns |
| **Formula** | $$\mu_{\mathrm{BL}} = \left[ (\tau \Sigma)^{-1} + P^\top \Omega^{-1} P \right]^{-1} \left[ (\tau \Sigma)^{-1} \Pi + P^\top \Omega^{-1} Q \right]$$ |
| **Variables** | \(\tau\) prior scale; \(P,Q,\Omega\) views |
| **Assumptions** | Normal returns; independent views if \(\Omega\) diagonal |
| **Page** | [`black-litterman.md`](black-litterman) |
| **Status** | PLANNED |

#### Mean-variance objective {#mean-variance}

| Field | Content |
|-------|---------|
| **Name** | Markowitz objective |
| **Formula** | $$\min_w \; \frac{\delta}{2} w^\top \Sigma w - w^\top \mu$$ |
| **Variables** | \(w, \mu, \Sigma, \delta\) |
| **Assumptions** | Convex QP; frictionless unless extended |
| **Page** | [`optimization-quant-finance.md`](optimization-quant-finance) |
| **Status** | PLANNED |

---

### Risk

#### EWMA variance {#ewma-variance}

| Field | Content |
|-------|---------|
| **Name** | RiskMetrics EWMA |
| **Formula** | $$\sigma_t^2 = \lambda \sigma_{t-1}^2 + (1-\lambda) r_t^2$$ |
| **Variables** | \(\lambda \in (0,1)\); \(r_t\) return |
| **Assumptions** | Constant decay; often Gaussian VaR downstream |
| **Page** | [`riskmetrics-ewma.md`](riskmetrics-ewma) |
| **Status** | PLANNED |

#### Parametric VaR (normal) {#parametric-var}

| Field | Content |
|-------|---------|
| **Name** | 1-day parametric VaR |
| **Formula** | $$\mathrm{VaR}_\alpha = z_\alpha \cdot \sigma_t \cdot V$$ |
| **Variables** | \(z_\alpha\) normal quantile; \(V\) portfolio value |
| **Assumptions** | Linear P&L; normal shocks |
| **Page** | [`riskmetrics-ewma.md`](riskmetrics-ewma) |
| **Status** | PLANNED |

#### Gaussian copula factor {#li-copula}

| Field | Content |
|-------|---------|
| **Name** | One-factor latent default |
| **Formula** | $$Y_i = \sqrt{\rho}\, Z + \sqrt{1-\rho}\,\varepsilon_i$$ |
| **Variables** | \(Y_i\) latent; \(\rho\) correlation |
| **Assumptions** | Gaussian copula; known marginals |
| **Page** | [`li-gaussian-copula.md`](li-gaussian-copula) |
| **Status** | NOT PLANNED (literacy) |

---

### Volatility & Options

#### Heston SDE {#heston-sde}

| Field | Content |
|-------|---------|
| **Name** | Heston stochastic volatility |
| **Formula** | $$dS_t = (r-q)S_t\,dt + \sqrt{v_t}\,S_t\,dW_t^{(1)};\quad dv_t = \kappa(\theta-v_t)\,dt + \xi\sqrt{v_t}\,dW_t^{(2)}$$ |
| **Variables** | \(\kappa,\theta,\xi,\rho,v_0\) |
| **Assumptions** | Affine SV; Feller: \(2\kappa\theta > \xi^2\) |
| **Page** | [`heston-model.md`](heston-model) |
| **Status** | PLANNED |

#### Merton jump-diffusion {#merton-jd}

| Field | Content |
|-------|---------|
| **Name** | Merton jump-diffusion |
| **Formula** | $$\frac{dS_t}{S_t} = (\mu - \lambda k)\,dt + \sigma\,dW_t + (J-1)\,dN_t$$ |
| **Variables** | \(\lambda\) jump intensity; \(J\) jump multiplier |
| **Assumptions** | Poisson jumps; independent of diffusion |
| **Page** | [`merton-jump-diffusion.md`](merton-jump-diffusion) |
| **Status** | PLANNED |

#### SABR forward SDE {#sabr}

| Field | Content |
|-------|---------|
| **Name** | SABR dynamics |
| **Formula** | $$dF_t = \sigma_t F_t^\beta dW_1;\quad d\sigma_t = \nu \sigma_t dW_2$$ |
| **Variables** | \(\alpha,\beta,\rho,\nu\) |
| **Assumptions** | Stochastic vol; Hagan asymptotic IV |
| **Page** | [`sabr-model.md`](sabr-model) |
| **Status** | PLANNED |

#### SVI raw {#svi}

| Field | Content |
|-------|---------|
| **Name** | SVI total variance |
| **Formula** | $$w(k) = a + b\left(\rho(k-m) + \sqrt{(k-m)^2 + \sigma^2}\right)$$ |
| **Variables** | \(k=\ln(K/F)\); \(a,b,\rho,m,\sigma\) |
| **Assumptions** | Per-slice fit; arb constraints separate |
| **Page** | [`svi-volatility-surface.md`](svi-volatility-surface) |
| **Status** | PLANNED |

#### Dupire local volatility {#dupire}

| Field | Content |
|-------|---------|
| **Name** | Dupire local vol |
| **Formula** | $$\sigma_{\mathrm{loc}}^2(K,T) = \frac{\partial_T C + (r-q)K\partial_K C - qC}{\frac{1}{2}K^2 \partial_{KK} C}$$ |
| **Variables** | \(C(K,T)\) call price surface |
| **Assumptions** | Diffusion; smooth surface |
| **Page** | [`dupire-local-volatility.md`](dupire-local-volatility) |
| **Status** | PLANNED |

---

### Fixed Income

#### Vasicek short rate {#vasicek}

| Field | Content |
|-------|---------|
| **Name** | Vasicek model |
| **Formula** | $$dr_t = \kappa(\theta - r_t)\,dt + \sigma\,dW_t$$ |
| **Variables** | \(\kappa,\theta,\sigma\) |
| **Assumptions** | Affine; allows negative rates |
| **Page** | [`fixed-income-models.md`](fixed-income-models) |
| **Status** | PLANNED |

#### CIR short rate {#cir}

| Field | Content |
|-------|---------|
| **Name** | CIR model |
| **Formula** | $$dr_t = \kappa(\theta - r_t)\,dt + \sigma\sqrt{r_t}\,dW_t$$ |
| **Variables** | Feller: \(2\kappa\theta > \sigma^2\) |
| **Assumptions** | Non-negative rates (continuous) |
| **Page** | [`fixed-income-models.md`](fixed-income-models) |
| **Status** | PLANNED |

#### Nelson–Siegel yield {#nelson-siegel}

| Field | Content |
|-------|---------|
| **Name** | Nelson–Siegel zero yield |
| **Formula** | $$y(m) = \beta_0 + \beta_1 \frac{1-e^{-m/\tau}}{m/\tau} + \beta_2\left(\frac{1-e^{-m/\tau}}{m/\tau} - e^{-m/\tau}\right)$$ |
| **Variables** | \(\beta_0,\beta_1,\beta_2,\tau\); maturity \(m\) |
| **Assumptions** | Smooth curve; not arb-free for all derivatives |
| **Page** | [`fixed-income-models.md`](fixed-income-models) |
| **Status** | PLANNED |

#### HJM drift condition {#hjm}

| Field | Content |
|-------|---------|
| **Name** | HJM no-arbitrage drift |
| **Formula** | $$\mu(t,T) = \sigma(t,T)\int_t^T \sigma(t,u)\,du$$ |
| **Variables** | Forward rate volatility \(\sigma(t,T)\) |
| **Assumptions** | Continuous forwards; measurable vol |
| **Page** | [`fixed-income-models.md`](fixed-income-models) |
| **Status** | PLANNED |

---

### Market Microstructure & Execution

#### Kyle lambda {#kyle-lambda}

| Field | Content |
|-------|---------|
| **Name** | Kyle equilibrium lambda |
| **Formula** | $$\lambda = \frac{\sigma_v}{2\sigma_u}$$ |
| **Variables** | \(\sigma_v\) info vol; \(\sigma_u\) noise vol |
| **Assumptions** | Single-period; linear pricing |
| **Page** | [`kyle-lambda.md`](kyle-lambda) |
| **Status** | PLANNED |

#### Almgren–Chriss trajectory {#almgren-chriss}

| Field | Content |
|-------|---------|
| **Name** | Optimal inventory path |
| **Formula** | $$x(t) = X \cdot \frac{\sinh(\kappa(T-t))}{\sinh(\kappa T)}, \quad \kappa = \sqrt{\frac{\lambda \sigma^2}{\eta}}$$ |
| **Variables** | \(X\) initial inventory; \(\eta\) temp impact |
| **Assumptions** | Linear temp impact; constant params |
| **Page** | [`almgren-chriss.md`](almgren-chriss) |
| **Status** | PLANNED |

---

### Time Series & Stat Arb

#### Ornstein–Uhlenbeck SDE {#ou}

| Field | Content |
|-------|---------|
| **Name** | OU process |
| **Formula** | $$dX_t = \kappa(\theta - X_t)\,dt + \sigma\,dW_t$$ |
| **Variables** | Half-life \(t_{1/2} = \ln(2)/\kappa\) |
| **Assumptions** | Constant parameters; mean reversion |
| **Page** | [`ornstein-uhlenbeck.md`](ornstein-uhlenbeck) |
| **Status** | PLANNED |

#### Engle–Granger spread {#engle-granger}

| Field | Content |
|-------|---------|
| **Name** | Cointegrating spread |
| **Formula** | $$S_t = P_{A,t} - \beta P_{B,t}$$ |
| **Variables** | \(\beta\) from OLS; ADF on residuals |
| **Assumptions** | Linear cointegration |
| **Page** | [`statistical-arbitrage.md`](statistical-arbitrage) |
| **Status** | PLANNED |

---

### Credit

#### Merton default prob {#merton-default}

| Field | Content |
|-------|---------|
| **Name** | Risk-neutral default probability |
| **Formula** | $$p_{\mathrm{def}} = \Phi\left(\frac{\ln(D/V_0) - (r-\frac{1}{2}\sigma_V^2)T}{\sigma_V\sqrt{T}}\right)$$ |
| **Variables** | \(D\) debt face; \(V_0\) assets |
| **Assumptions** | GBM assets; single maturity barrier |
| **Page** | [`merton-structural-credit.md`](merton-structural-credit) |
| **Status** | PLANNED |

---

### Causal Inference

#### DiD estimator {#did}

| Field | Content |
|-------|---------|
| **Name** | Difference-in-differences |
| **Formula** | $$\hat{\tau}_{\mathrm{DiD}} = (\bar{Y}_{T,1} - \bar{Y}_{T,0}) - (\bar{Y}_{C,1} - \bar{Y}_{C,0})$$ |
| **Variables** | Treatment/control; pre/post |
| **Assumptions** | Parallel trends |
| **Page** | [`causal-inference.md`](causal-inference) |
| **Status** | RESEARCH |

---

### Infrastructure

#### PIT eligibility {#pit}

| Field | Content |
|-------|---------|
| **Name** | Point-in-time eligibility |
| **Formula** | $$\mathrm{Eligible}(o, T) \iff t_a(o) \le T \land \neg\mathrm{Superseded}(o,T)$$ |
| **Variables** | \(t_a\) availability; revision chain |
| **Assumptions** | Floppydisk metadata complete |
| **Page** | [`temporal-correctness.md`](temporal-correctness) |
| **Status** | PLANNED |

---

## Alphabetical Quick Lookup

| Formula ID | Short name |
|------------|------------|
| `almgren-chriss` | AC optimal path |
| `black-litterman` | BL posterior |
| `black-litterman-equilibrium` | BL Pi |
| `did` | DiD tau |
| `dupire` | Local vol |
| `engle-granger` | Spread |
| `ewma-variance` | EWMA |
| `heston-sde` | Heston |
| `hjm` | HJM drift |
| `kyle-lambda` | Kyle lambda |
| `li-copula` | Gaussian copula |
| `mean-variance` | MV objective |
| `merton-default` | Structural default |
| `merton-jd` | Jump diffusion |
| `nelson-siegel` | NS yield |
| `ou` | OU SDE |
| `parametric-var` | VaR |
| `pit` | PIT predicate |
| `sabr` | SABR |
| `svi` | SVI |
| `vasicek` | Vasicek |
| `cir` | CIR |

---

## Usage Notes

1. Link formulas in research artifacts as `formula-index#black-litterman`.
2. Always attach **convention block** (annualization, measure, currency).
3. **IMPLEMENTED** status applies to **this index page only**—not engine code.

---

## Related Documents

- [`institutional-model-map.md`](institutional-model-map)
- [`../24-references/`](24-references/)
- [`attribution-policy.md`](attribution-policy)

---

## Implementation Status

| Item | Status |
|------|--------|
| Formula index (this page) | **IMPLEMENTED** |
| Linked engines | **PLANNED** / **RESEARCH** |
