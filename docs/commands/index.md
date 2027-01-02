# Commands and Configuration

## Player commands

[Micro Repeaters](../exosuits/micro-repeaters#link-a-suit) use `/microRepeaters list` and `/microRepeaters select <name or chip number>` to switch between linked Mark XLII suits.

[Symbiote management](../powers/symbiotes#bonding) opens with `/potentia symbiote`. Use `/symbiote name <name>` to name an unnamed symbiote. [Symbiogenesis](../powers/symbiotes#symbiogenesis) permanently replaces the parent on completion.

[Exosuit chat commands](../exosuits/mark-viii#ai-commands) let you recall a suit, control entry or put it on guard duty.

| Command | Use |
| --- | --- |
| `/potentia family human` | Start a family with the adult [Human](../world/humans) you are looking at. See [Breeding](../world/breeding) for the player-to-player command. |
| `/potentia attributeLimiter speed 50` | Suppress up to 50 points of your active speed stat. See [Attribute Limiters](../gameplay/attribute-limiters) for the available traits. |
| `/potentia hud stamina` | Show your local [stamina HUD](../gameplay/stamina) settings. |
| `/potentia gliding on\|off` | Enable or disable power-granted gliding for yourself. Ordinary Elytra flight is unaffected. |
| `/poyhug combatProgram` | Install the [Combat Specialist](../gameplay/base-abilities) program when eligible. |
| `/potentia combat slot <1–5> <technique>` | Assign a combat technique to a slot. Use `none` to clear it. |

Special-power commands are listed on the relevant [power pages](../powers/).

[Creative exosuit fitting](../exosuits/construction#creative-fitting) equips a complete suit in empty armor slots.

## Operator commands

[Symbiote admin commands](../powers/symbiotes#admin-commands) let you spawn a specimen, set Bond and Skill Points, or call down a meteorite.

`/potentia admin` requires gamemaster permission (normally operator level 2). Its target arguments accept an online player name or a selector such as `@s`, `@p` or `@a`. The examples use `@s` from in-game chat. From the server console, use a player name.

| Command | Use |
| --- | --- |
| `/potentia admin refill @s` | Refill [current stamina](./stamina) to the player's maximum. |
| `/potentia admin max @s` | Set all four development groups to 100% and maximum/current stamina to 1,000. Raise supported skillpoint balances to at least 1,000 for held powers and installed Combat Specialist. Skill purchases and prerequisites still apply. |
| `/potentia admin reroll_special_power 1 @s` | Randomly replace an occupied [special-power slot](./change-special-power). |
| `/potentia destruction` | Check or change the world's [destruction mode](../gameplay/destruction). |
| `/potentia research restore @s except_flight` | Restore genetic research except Flight and restore formula and result verification for Potentia, Debilis and Imminuere. This preset removes Flight research if it was already known. |

Palladium's `data-attachment` commands read and edit saved values. Use `get` to inspect a value, `set` to replace it and `add` to increase a numeric value. Tab completion shows available arguments. For power slots and other values that drive several systems, use the dedicated Potentia command where available.

- [Change Special Power](./change-special-power)
- [Genetic Points](./genetic-points)
- [Stamina](./stamina)
- [Skillpoints](./skill-points)

## World configuration

- [Gamerules](../configuration/gamerules) lists the default values and what they control.
- [Addon Support](../configuration/addon-support) explains how to register custom Potentia content in a Palladium addonpack.
