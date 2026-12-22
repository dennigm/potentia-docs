# Pathogen Synthesizer

The Pathogen Synthesizer creates custom viruses and replicates existing virus or antidote vials.

## Craft the synthesizer

You need four Iron Ingots, two Advanced Electronics, one Glass Pane, one Mechanical Frame and one Bio-Gel Pack.

| | | |
| --- | --- | --- |
| Iron Ingot | Advanced Electronics | Iron Ingot |
| Glass Pane | Mechanical Frame | Bio-Gel Pack |
| Iron Ingot | Advanced Electronics | Iron Ingot |

## Design a virus

Open the machine and use its editor to configure a strain. The default design budget is **100 points**.

| Tab | What to configure |
| --- | --- |
| Overview | Give the strain a name and color and review its point cost. |
| Targets | Set which entities can become infected, using entity types, powers, traits or other available conditions. |
| Spread | Configure transmission routes, ranges, chances and intervals. |
| Symptoms | Define effects such as attribute changes, status effects, resource changes and lasting consequences. |
| Stages | Set the duration, infectiousness, recovery and symptoms of each stage. New stages inherit symptoms from the preceding stage and can change or end them. |
| Treatment | Define conditions that can slow the disease or lead to recovery. |
| Production | Review the required materials and start manufacture. |

The point total updates as you edit the design. Manufacture requires a valid design within the budget. Attribute symptoms can reduce an attribute by up to 100%, and status effect symptoms are limited to neutral or harmful effects at levels I–III. Configured treatments can reduce biological complexity by up to 30 points.

Conditions can be combined with AND, OR and NOT rules. Treatments triggered by consuming an item can provide recovery or cure chances. Sustained conditions can also slow stage progression.

A new virus's name and color are cosmetic. Its actual properties determine its strain identity.

## Manufacture a virus

Go to **Production** and select **New virus**. The machine displays the blood types, reagent and quantities required by the current design.

| Default requirement | Quantity |
| --- | --- |
| Distinct blood samples | One up to 40 points, two above 40 through 80, three above 80. |
| Empty Vial | 1 |
| Bio-Gel Pack | One per 25 points, rounded up, minimum 1. |
| Reagent | One per 10 points, rounded up, minimum 1. The machine selects Sugar, Redstone or Bone Meal. |

Blood must match the requested donor species. Either a Blood Syringe or a blood vial works. See [Collect blood](./blood-analyzer#collect-blood). Add the required ingredients and press **Manufacture**. At default settings, a 20-point design takes 30 minutes and a 100-point design takes 60 minutes.

Collect the filled virus vial and returned blood containers from the output slots. You can [convert the vial to a syringe or throwable](./viruses#apply-a-dose). The machine saves its design when closed. Use **Clear design** to start over. Successful manufacture automatically resets the design.

## Replicate a vial

In **Production**, select **Replication**. Insert one filled virus or antidote vial, one empty Vial, one Bio-Gel Pack and one Sugar per 25 strain points, rounded up (minimum 1). Press **Replicate** to produce two identical filled vials.

Replication takes five minutes for a 20-point strain or ten minutes for a 100-point strain at default settings. You can replicate a valid existing strain even if its current point cost exceeds the limit for new designs.

The machine handles one job at a time. [Biological Aptitude](../powers/biological-aptitude) reduces processing time tenfold. Cancel returns committed ingredients and forfeits progress.
