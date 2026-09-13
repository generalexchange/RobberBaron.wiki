# Case Study: The Perfect Backtest

> **Status:** RESEARCH narrative  
> **As of:** documentation pass 2026-09  
> **Brand:** Robber Baron

---

## QUESTION

Why do many “spectacular” historical simulations fail in live research—and which bugs make a backtest look perfect?

---

## DATA

Conceptual inputs for an equity/options research backtest:

- Price and corporate-action history  
- Membership / universe history (who was tradeable when)  
- Point-in-time fundamentals or alternative features  
- Option chains with timestamps (if options involved)  
- Cost model: spread, fees, borrow, slippage  

**Requirement:** every field must be available **as-of** the decision time. Floppydisk (EXTERNAL) is the intended source of PIT discipline; this repo does not yet implement joins.

---

## HYPOTHESIS

A strategy with strong in-sample PnL after “careful” coding is ready for capital.  
**Robber Baron’s counter-hypothesis:** Perfect-looking backtests usually encode at least one of: look-ahead, leakage, survivorship, or unrealistic fills.

---

## METHOD (PLANNED)

1. Freeze decision timestamps  
2. Build features with explicit as-of  
3. Apply walk-forward splits with purge/embargo where labels overlap  
4. Simulate fills with conservative microstructure assumptions  
5. Compare against naive baselines  
6. Produce a `ResearchResult` that lists residual risks of the sim  

---

## FAILURE MODES

### Look-ahead / leakage

- Joining “daily” fundamentals that were published after the close used for the signal  
- Using adjusted prices in a way that embeds future splits incorrectly for the decision  
- Label windows that overlap training features without purge  

### Survivorship

- Universe = today’s liquid names projected backward  
- Delisted names dropped from loss side of history  

### Unrealistic fills

- Always mid; never walked the book  
- Options filled at theoretical model mid with zero wing penalty  
- No borrow fees on shorts; no assignment events  

### Research process failures

- Tuning thresholds on the same window used for reporting  
- Multiple testing without disclosure  

---

## EVIDENCE STANDARD

| Supports honesty | Undermines honesty |
|------------------|--------------------|
| PIT tests that fail when future columns sneak in | “It worked on my CSV” |
| Degradation under wider spreads | Only mid-mark PnL |
| Baseline still competitive | Only complex model shown |
| Documented universe construction | Silent survivor set |

**No fake benchmarks:** this case study asserts no numerical edge for Robber Baron.

---

## CONCLUSION

Robber Baron must treat the “perfect backtest” as a **bug class**, not a goal. Validation tooling (PLANNED) should make leakage and fantasy fills harder to ship than to catch. See also [`../07-financial-machine-learning/leakage.md`](../07-financial-machine-learning/leakage.md) and [`../14-backtesting/`](../14-backtesting/).
