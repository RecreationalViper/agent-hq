# Head Trader - 2026-12-12

> Weekly supervisor review of the paper-trading desk (day-trader skill). Practice money only. Not investment advice.

## Summary
The desk outperformed SPY (-1.06% vs. -6.29%) entirely through cash drag and multi-asset allocation, but failed to protect open profits and is holding decaying equity positions into a high-volatility regime.

## Strengths
- **Capital preservation:** High cash reserves and the 10% allocation to Treasuries (IEF at +1.54%) insulated the desk while the broader market declined over 6%.
- **No impulsive chasing:** Zero trades were forced over the last week as volatility spiked (VIX reached 26.2).

## Weaknesses / Leaks
- **No profit protection (What happened vs. What should have happened):** COST was allowed to round-trip from +4.41% down to -0.99%. *What should have happened:* Once an asset gains over 3% to 4%, the stop must trail to breakeven to eliminate downside risk.
- **Flawed invalidation criteria:** QQQ was bought on short-term momentum and is down -4.94%, yet its invalidation condition is defined as "5-day momentum turns negative and RSI >70"—a logically contradictory condition in a declining market that makes the rule impossible to trigger.
- **Ignoring prior orders:** AMZN and COST still sit on passive default 8% stops marked "bought before stops existed" instead of dynamic structural levels.
- **Edge sample size:** Five trades over one month is insufficient history to validate whether the desk's momentum rule matches its backtested 45% win rate in live execution.

## Specific Fixes
- **In `trading.json`:** Add `"breakevenTriggerPct": 3.0` and `"trailingStopPct": 3.0` to force automated profit preservation once positions become green.
- **Prompt change (Risk Manager):** Add rule: *"Reject any trade recommendation where the invalidation condition combines opposing momentum indicators (e.g., negative momentum alongside overbought RSI). Invalidation must be a single deterministic price or moving-average cross."*

## Priority
1. **Move COST stop to breakeven (entry price):** Do not let a winning trade become an 8% loss.
2. **Re-specify QQQ invalidation:** Replace the contradictory RSI rule with an explicit price level or moving average cross immediately.
3. **Impose a risk-off filter:** Bar any new equity or index buys while the VIX remains above 25 and credit spreads widen.
