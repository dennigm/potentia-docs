# Mobs with Powers

## Finding powered mobs

Eligible mobs have a **0.2%** chance to spawn with active Potentia by default, roughly **1 in 500**. The roll applies to natural spawns, chunk-generation spawns and mobs created using a spawn item such as a spawn egg. Server operators can set the percentage with `/gamerule potentia:mobs_with_powers <percent>` using a value from 0 to 100.

Offspring can also receive powers [through inheritance](./breeding#what-offspring-inherit). To identify a mob's traits and power slots, scan it with a [Genetic Analyzer](../research/genetics-research).

A [Potentia Detector](../research/potentia-detector) can signal when a powered mob passes directly in front of it.

## How mobs use powers

A mob uses active techniques supported by that power's combat behavior. It needs an attack target and generally needs line of sight and the right distance. Babies and Humans under 13 cannot use these combat techniques. Allied Humans ordered to stay do not use the shared active combat controller.

Some powers have passive effects without an active attack. For example, [Adaptation](../powers/adaptation) can build resistance to damage types on mobs. Other powers may appear in a scan with no corresponding mob technique.

Mobs can automatically unlock ordinary combat upgrades when they meet the prerequisites. Most upgrades that cost Genetic Points require **talent**. A power can allow a specific exception, such as Viltrumite's Survival of the Fittest.

## Talent

Each mob has a **10%** chance to be talented. Talent is rolled independently, including for offspring. An advanced Genetic Analyzer scan using [Biological Aptitude](../powers/biological-aptitude) shows a star next to a talented mob's name.

## Server settings

`/gamerule potentia:mob_ability_frequency <value>` changes the pauses between active mob techniques. The default is **100**. A value of **50** doubles those pauses and **200** halves them. A value of **0** disables the shared AI's active technique inputs. Passive effects and the abilities' own cooldowns keep their normal rules.
