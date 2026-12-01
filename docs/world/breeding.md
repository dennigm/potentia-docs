# Breeding

## Two Humans

Right-click each adult [Human](./humans) with an edible item and let them meet. Both must be peaceful, able to breed and off cooldown. Leave room for the child near them. Feeding a Human who is still on cooldown reports the remaining time.

## Player and Human

Stand within **4 blocks** of a peaceful adult Human, look at them and run `/potentia family human`. Both of you must be off the family cooldown. The child is a Human mob.

## Two players

Stand within **4 blocks** of each other. One player runs `/potentia family PlayerName` using the other player's name. The other player has **5 seconds** to run the same command with the first player's name. Successful confirmation creates a Human child. Both parents can interact with the child.

After a successful birth, both parents have a **200-minute cooldown** measured in game time. [Biological Aptitude](../powers/biological-aptitude#reset-breeding-cooldowns) can reset it.

## What offspring inherit

Inheritance also works when other breedable Minecraft mobs produce offspring. At least one parent must have stored Potentia genetics for traits to pass on. A child can inherit a genetic profile without starting powered. At least one parent with active Potentia is required for powers to activate at birth.

| Rule | What happens |
| --- | --- |
| Numeric traits | The child rolls a value between the two parents' contributions, including either endpoint. If the strength contributions are 42% and 87%, the child can inherit any whole value from 42% to 87%. |
| Special powers | For each power slot, the child picks one parent's contribution. Only powers eligible for mob inheritance can pass on. A power already expressed in another slot cannot occupy a second slot. |
| Hidden traits | The child keeps both parental contributions. By default, each parent's contribution for each trait has a **20%** chance to come from one of their two inherited background values. A power can therefore reappear in a later generation. |
| Mutation | Each eligible child has a **1%** chance for one trait to reroll. The result can be higher or lower and can pass to later generations. |

Use the [Genetic Analyzer](../research/genetics-research) to compare researched traits. [Biological Aptitude](../powers/biological-aptitude) shows inherited background values where available. To breed for higher stats, compare the offspring before choosing the next pair. Each numeric trait rolls separately, so parents strong in different traits can produce a child that is strong in both or lower in both.

Server operators can change the two percentages with `potentia:hidden_gene_expression_chance` and `potentia:mutation_chance`.
