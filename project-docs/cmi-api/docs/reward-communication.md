# Complete reward communication

## What players should understand

Every adopted reward flow explains its current state, the actual benefit or result, and one useful next step. The Feature Plugin keeps its own prefix and identity.

| State | Meaning | Example |
| --- | --- | --- |
| Milestone earned | Progress or a badge has been recorded; this does not promise an item | `First Day earned. Your badge is saved on your journey.` |
| Reward ready | The goal is complete and a claim is available | `Your quest reward is ready: 2 broker points. Review the reward before its period resets.` |
| Reward received | The feature verified and recorded its own payout | `+5 broker points saved; +1% selling bonus today. [View cap upgrades]` |
| Reward request recorded | A server reward request was accepted; the external provider's delivery is not verified | `Requested: Explorer Box. Delivery is not confirmed here. Check the reward, or share this reference with staff.` |
| Completion saved | The completion or earlier claim is recorded; there may be no separate payout | `You already collected this quest reward for this period. [View quests] [View request]` |
| Waiting for review | A reward may have been partly delivered | Keep your reference and contact staff before trying again. |

An accepted console command is never proof that an item, money, permission, or key reached the player. Even a finalized command receipt cannot establish the external provider's delivery. The request message distinguishes confirmed internal changes from that requested reward. It does not silently resend anything.
