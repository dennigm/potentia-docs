# Attributes

Attributes are the physical traits you activate when you [become a superhuman](../getting-started/becoming-a-superhuman). Your starting genetics vary from character to character. Numeric traits are shown in tiers from F to S. Several values can share a tier. Other traits, such as Fire Resistance, are either present or absent.

## Read your stats

Open **Attributes** in the power screen for your trait tiers and development. Use [P.O.Y.H.U.G](../research/equipment#handheld-tools) to see your developed stats. A [Genetic Analyzer](../research/genetics-research) can read researched raw traits on other subjects.

Raw genetics determine a trait's underlying potential. Development scales the benefits of most numeric traits. Equipment, temporary effects and special powers can change your effective stats separately.

## Physical traits

| Trait | Effect |
| --- | --- |
| Vitality | Increases maximum health. |
| Recovery | Restores health over time. The highest setting restores 1 HP every 3 seconds. |
| Strength | Increases melee attack damage. It also affects strength-based [combat techniques](./base-abilities). |
| Speed | Increases ground movement speed while sprinting. |
| Resistance | Adds armor, reducing incoming damage. |
| Toughness | Adds armor toughness, helping your armor withstand stronger hits. |
| Knockback Resistance | Reduces how far hits push you. |
| Jump Boost | Increases jump strength while sprinting or crouching. |
| Agility | Adds forward momentum to sprint jumps. |
| Flight | Enables propelled flight for players with at least 40 raw Flight and positive flight speed. Agility development contributes to the speed bonus. See [flight controls](#flight-controls). |

## Flight controls

Double-tap your jump key to start or stop ordinary powered flight. If you have multiple sources of flight, your current source remains active while it is available. When you start flying again, specialized powers such as [Avian Physiology](../powers/avian-physiology) take priority over genetic Flight, and natural flight takes priority over exosuit propulsion.

If the current source fails, for example because you lose too many feathers or run out of RF, flight stops. Double-tap jump again to start with an available source.

For power-granted gliding, use `/potentia gliding on` or `/potentia gliding off`.

## Traits that are present or absent

| Trait | Effect |
| --- | --- |
| Fire Resistance | Protects against ordinary fire and lava and extinguishes burning. Some enhanced attacks can bypass it. |
| Cold Resistance | Counters freezing and protects against frost damage covered by the resistance. Some abilities can still trap you in ice. |
| Oxygen Independence | Keeps you from drowning and lets you stay underwater. |
| Enhanced Vision | Improves vision in darkness. |
| Saturation | Refills hunger to 18 food points (9 drumsticks) while active. |

## Train development or change genetics

Players start with **20% development** in each group under the default world settings. Sprint to train **Speed**, jump to train **Agility**, deal damage to train **Offense** and take damage to train **Defense**. Strength uses Offense. Vitality, Resistance, Toughness and Knockback Resistance use Defense. Jump Boost and Flight use Agility.

Development caps at 100%. A training increment adds 0.1 percentage points to its group. World administrators can change how much activity is required with `potentia:attribute_progress_rate`. [Death can reduce development](./stamina#death-and-world-settings). To increase the underlying trait, use an [attribute DNA segment](../research/dna-segments#attribute-segments) and spend [Genetic Points](./genetic-points).

Use [Attribute Limiters](./attribute-limiters) to reduce selected bonuses while keeping your training and genetics.
