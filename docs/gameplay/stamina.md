# Stamina

Stamina pays for many special powers and [combat techniques](./base-abilities). Players start with **100 maximum stamina**. The bar shows when you are drained or [depowered](../research/genetic-destabilizers). Use `/potentia hud stamina` to see the current display settings. Add `position <x> <y>`, `scale <value>` or `visible <true|false>` to change them.

## Spending and recovery

Some abilities charge once. Others charge repeatedly while active. A charge can take you below zero. At zero or below, exhaustion applies Slowness IV, Weakness III and a one-time penalty of 20 stamina. Allow the bar to recover before spending again.

Base recovery runs every **4 seconds** at **0.75% of maximum stamina** by default. The base calculation stops increasing at **2,000 maximum stamina**, so the default recovery above that threshold is 15 stamina per interval before modifiers. [Titan](../serums/titan) adds a temporary recovery bonus. [Cybernetic stability](../cybernetics/stability) limits how far normal recovery can refill the bar.

## Choose a path

Open the **Stamina** path selection in the power screen once it becomes available. The choice is permanent in normal play. Training gains require a chosen path.

| Path | How maximum stamina grows |
| --- | --- |
| Cultivation | Spend stamina equal to your maximum, up to a 2,000-spend threshold, for +1 maximum stamina at the default rate. |
| Prodigy | Below 800 maximum stamina, the same spending threshold gives +3. Above 800, it takes three times the normal spending for +1. In the current build, exactly 800 satisfies neither training condition. |
| Adaptive | Gain training passively each recovery interval, based on 80% of the recovery amount. Spending stamina does not advance this path. |
| Gambit | Earn +2 at the same spending threshold as Cultivation. The death penalty for maximum stamina is larger. |

For example, a Cultivation player with 100 maximum stamina gains one maximum point after spending 100 stamina. At 2,500 maximum stamina, the same increase takes 2,000 stamina spent.

## Death and world settings

By default, death with active Potentia costs **2% of maximum stamina**, or **30% with Gambit**. The game rounds the stamina lost down to a whole point. Maximum stamina of 20 or less is exempt. Development has a separate **0.5% relative loss** by default and Gambit does not multiply it.

World administrators can change `potentia:stamina_rate`, `potentia:stamina_progress_rate`, `potentia:stamina_death_loss` and `potentia:development_death_loss`. Gambit multiplies the configured stamina death penalty by 15, capped at 100%.

See [Stamina commands](../commands/stamina) for operator commands and [Gamerules](../configuration/gamerules#player-progression) for world settings.
