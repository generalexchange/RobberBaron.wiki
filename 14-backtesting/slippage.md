# Slippage

> **Status:** RESEARCH / PLANNED. Implementation status: **PLANNED**.  
> **Brand:** Robber Baron  
> **Companions:** [`transaction-costs.md`](14-backtesting/transaction-costs), [`liquidity.md`](14-backtesting/liquidity), [`execution-model.md`](14-backtesting/execution-model)

---

## Simple View

**Slippage** is the difference between the price you *assumed* you would get and the price you *effectively* got when the order interacted with the market. It includes moving through the book, adverse selection, and delay between decision and fill.

> **WARNING**
> Assuming mid-price fills at arbitrary size is not a neutral default—it is an optimistic fantasy for anything beyond tiny clips.

---

## Practical View

### Sources of slippage

| Source | Intuition |
|--------|-----------|
| Delay | Signal at \(t\), fill at \(t+\ell\); price moved |
| Spread crossing | Paying the offer / hitting the bid |
| Temporary impact | Your order walks the book |
| Permanent impact | Your trade shifts the efficient price |
| Volatility during execution | Larger variance for slower algos |

### Research modeling levels

1. **Fixed bps** — crude screen.  
2. **Spread multiple** — \(k \times\) half-spread.  
3. **Participation model** — impact \(f(q / \mathrm{ADV})\).  
4. **Stochastic fill** — distribution over fill prices (Monte Carlo nested in backtest—expensive).

### Robber Baron posture (PLANNED)

- Prefer reporting **ranges** under slippage stress  
- Disallow “zero slippage” for capacity claims  
- Tie slippage severity to liquidity tags from Floppydisk when available ([`../02-floppydisk/`](../02-floppydisk/))

> **RESEARCH NOTE**
> Slippage is not a fudge factor to tune until the Sharpe looks good. Fix the model version before searching strategy parameters—or count the joint search in multiplicity.

---

## Mathematical View

Decision mid (or reference) \(P^{\mathrm{ref}}_t\), fill price \(P^{\mathrm{fill}}_t\):

\[
\mathrm{Slip}_t = \mathrm{side}_t \cdot \big(P^{\mathrm{fill}}_t - P^{\mathrm{ref}}_t\big).
\]

A common reduced-form impact:

\[
\mathrm{Impact}(q) = \sigma \sqrt{\frac{|q|}{V}} \,\mathrm{sign}(q) \cdot \kappa,
\]

with \(\sigma\) volatility, \(V\) volume scale, \(\kappa\) calibrated constant. Robber Baron will **not** invent a universal \(\kappa\); any constant used must be versioned and stress-tested. No fake precision.

Pathwise cost contribution \(\approx q_t \cdot \mathrm{Slip}_t\).

---

## Robber Baron use case (PLANNED)

**Intent:** Execution model plugins expose slippage as a first-class assumption object on strategy cards.

**Implementation status:** **PLANNED**.

---

## Related pages

- [`liquidity.md`](14-backtesting/liquidity)  
- [`execution-assumptions.md`](14-backtesting/execution-assumptions)  
- [`../12-risk/liquidity-risk.md`](../12-risk/liquidity-risk.md)  

---

*The fill you imagined is not the fill you earned.*
