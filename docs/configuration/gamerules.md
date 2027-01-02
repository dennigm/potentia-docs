# Gamerules

Use `/gamerule potentia:<name>` to read a game's setting. Add a value to change it. The tables list defaults for new worlds. An existing world can have different values.

```text
/gamerule potentia:stamina_death_loss
/gamerule potentia:stamina_death_loss 0.5
/gamerule potentia:ability_destruction 1
```

## Player progression

| Gamerule | Default | Effect |
| --- | ---: | --- |
| `potentia:stamina_rate` | 0.75 | Base percent of [maximum stamina](../gameplay/stamina) recovered each 4 seconds. The base calculation uses up to 2,000 maximum stamina. Use 0 to disable base recovery. |
| `potentia:stamina_progress_rate` | 1 | Base maximum stamina gained per training increment. At 2, Cultivation gains 2 and Gambit gains 4. Use 0 to disable these gains. |
| `potentia:stamina_death_loss` | 2 | Percent of maximum stamina lost on death with active Potentia. Maximum stamina of 20 or less is exempt. Gambit multiplies the loss by 15, capped at 100%. |
| `potentia:development_death_loss` | 0.5 | Relative percent lost from each development group on death with active Potentia. For example, at a loss rate of 2, a group at 20% drops to 19.6%. |
| `potentia:skillpoint_rate` | 1000 | Progress required for one Skillpoint in abilities that use the shared threshold. Lower values reduce the requirement. |
| `potentia:attribute_progress_rate` | 100 | Attribute training requirement as a percentage of the baseline. Use 50 for half the normal requirement or 200 for double. |
| `potentia:development_start` | 20 | Starting development percent in all four development groups for newly initialized players. |
| `potentia:genetic_points_start` | 14 | Starting [Genetic Points](../gameplay/genetic-points) for newly initialized players. |
| `potentia:stat_bias` | 1.1 | Bias for rolled starting stats that use the shared founder distribution. Higher values favor lower results. At 0 those stats roll uniformly. |
| `potentia:natural_born` | 10 | Percent chance a newly initialized player starts with active Potentia powers. |

## Mobs and breeding

| Gamerule | Default | Effect |
| --- | ---: | --- |
| `potentia:mobs_with_powers` | 0.2 | Percent chance a [mob spawns with powers](../world/mobs-with-powers). Applies to natural, chunk-generation and spawn-item spawns. |
| `potentia:mob_ability_frequency` | 100 | Scale for the timing of active mob techniques. 50 doubles the pauses, 200 halves them, and 0 disables active inputs from the shared combat AI. |
| `potentia:mutation_chance` | 1 | Percent chance that one trait rerolls for each eligible [offspring](../world/breeding). |
| `potentia:hidden_gene_expression_chance` | 20 | Percent chance per trait and parent that an inherited background value supplies that parent's contribution. |

## Research and serums

| Gamerule | Default | Effect |
| --- | ---: | --- |
| `potentia:require_research` | true | Enforces the [genetic and serum research](../research/) requirements. Setting it to false bypasses checks. Ingredient costs still apply. |
| `potentia:machine_processing_seconds` | 3600 | Game seconds for a new repeat serum treatment batch. 0 completes it immediately. Biological Aptitude uses 10% of the configured duration. |
| `potentia:machine_recalibration_chance` | 10 | Percent chance that collecting a minigame treatment batch makes the next one require a new puzzle. Fixed-reagent and beacon treatments are exempt. |
| `potentia:can_inject_players` | false | Allows injecting other players through supported items when true. Self-injection and other validation rules still apply. |
| `potentia:keep_infections_on_death` | false | Preserves active [virus infections](../research/viruses#recovery) through death when true. |

## Symbiotes and meteorites

| Gamerule | Default | Effect |
| --- | ---: | --- |
| `potentia:symbiote_meteorite_interval` | 200 | Average interval in Minecraft days for [natural impacts](../world/meteorite) before population adjustments. Set to 0 to disable natural falls. |
| `potentia:symbiote_population_decay` | true | Natural impacts become less frequent as the world accumulates impacts. |
| `potentia:genetic_resonance` | true | Allows players to [request meteorites](../world/meteorite#calling-a-meteorite) with Genetic Points. |
| `potentia:symbiote_bonding_rate` | 100 | Percentage of the normal [bonding rate](../powers/symbiotes#bonding). Set to 200 for twice the speed. |

## Combat and world effects

| Gamerule | Default | Effect |
| --- | ---: | --- |
| `potentia:ability_destruction` | 2 | [Terrain destruction](../gameplay/destruction) mode. 0 = None, 1 = Controlled, 2 = Full. Use `/potentia destruction` to check the current mode by name. |
| `potentia:time_abilities_affect_world_time` | true | Allows time abilities to change the day/night clock. Local effects can still work when this is false. |
| `potentia:limb_loss_chance` | 0 | Percent chance to attempt [biological limb loss](../cybernetics/limbs) as survival on an eligible killing blow. 0 disables it. Positive values also enable the existing genetic-defect limb loss behavior. |
| `potentia:limb_loss_severity` | 3 | Number of draws per limb-loss survival attempt, from 1 to 8. Draws can repeat or deal extra damage. Losing an upper limb also removes its lower section. |
