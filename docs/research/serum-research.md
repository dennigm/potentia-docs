# Serum Research and Processing

Use **Progress** on the [Research Computer](./research-computer) for first discoveries and **Serums** for available production recipes.

For effects and crafting ingredients, see the [serum guides](../serums/).

## Make Prototype Potentia

1. Collect blood from an Iron Golem, a Phantom, a Cat and a Spider. Use a syringe on each donor, then craft each blood-filled syringe with an empty vial. The vial records its donor type. Bring a Golden Apple as the fifth source.
2. At the **Potion Research Station**, insert one source and a candidate reagent, then select **Experiment**. Each source has a reagent assigned to you. A wrong guess consumes one source and one reagent and reveals a letter of the correct reagent's name. A correct guess creates a processed formula piece. Keep one piece from each source.
3. Combine the five processed pieces in the **Serum Synthesizer** and select **Craft**. This makes the first Prototype Potentia vial and unlocks its regular synthesis recipe. Your formula pieces are tied to your own research.
4. [Fill and use a syringe](../serums/#fill-and-use-a-syringe). See the [Potentia outcome table](../serums/potentia#variants-and-effects) for the risks of Prototype Potentia.

## Unlock later formulas

For the Potentia line, use the exact predecessor serum and scan the same surviving subject. A transformation with a genetic defect still counts. For the Debilis line, the predecessor must successfully remove the subject's powers before the scan. Use the **Genetic Analyzer** on another subject or **P.O.Y.H.U.G** for a self-scan. The scan has no deadline for either line.

After verification, bring a vial of the predecessor serum to the experiment shown in **Progress**.

### Potentia progression

| Formula | Predecessor | First discovery |
| --- | --- | --- |
| Prototype Potentia | — | [Process five sources and synthesize the pieces](#make-prototype-potentia). |
| Potentia | Prototype Potentia | Pair the Prototype vial with a Fermented Spider Eye in the [Potion Research Station](./equipment#potion-research-station). |
| Alpha Potentia | Potentia | Complete the [assigned instrument](./equipment#assigned-instruments). |
| Beta Potentia | Alpha Potentia | Complete the assigned instrument. |
| Potentia V | Beta Potentia | Complete the assigned instrument. |
| Gamma Potentia | Potentia V | Start 60 uninterrupted seconds (1,200 ticks) of exposure in the [Beacon Exposure Holder](./equipment#beacon-exposure-holder). |
| Delta Potentia | Gamma Potentia | Complete the assigned instrument. |
| Potentia Omicron | Delta Potentia | Complete the assigned instrument. |
| Potentia Omega | Potentia Omicron | Complete the assigned instrument. |
| Potentia X | Potentia Omega | Complete the assigned instrument. |

### Debilis progression

Debilis-A starts a separate line and requires no Potentia research. Process a Spider Eye, a Potion of Weakness, a Potion of Slowness and Rotten Flesh separately at the Potion Research Station. Use the letter clues to identify each source's reagent, then combine the four processed pieces in the Serum Synthesizer. The processed Rotten Flesh becomes a marked Wither Rose. Use that result for the first synthesis.

| Formula | Predecessor | First discovery |
| --- | --- | --- |
| Debilis-A | — | Process and synthesize the four initial pieces. |
| Debilis-B | Debilis-A | Complete the assigned instrument. |
| Debilis-C | Debilis-B | Complete the assigned instrument. |
| Debilis-D | Debilis-C | Discover the Potentia X formula, then complete the assigned instrument. |

### Complete an assigned experiment

Check **Progress** for your assigned instrument after verifying the predecessor. Insert the preceding vial, open **Experiment** and use **References** for the instrument's measurements or controls. A failed attempt keeps the vial. Reopening starts a fresh puzzle with the same instrument. The first successful submission consumes the sample, unlocks the formula and awards one vial.

## Produce more vials

- **Serum Synthesizer:** Use the formula's regular ingredients and select **Craft** for immediate production. For Prototype Potentia, the regular recipe uses its [nucleotides](./nucleotides) and a water vial. Some serums are discovered by successfully synthesizing their recipe and have no separate experiment.
- **Repeat treatment:** After discovering a formula through a machine experiment, use the same equipment to upgrade another predecessor vial. Start the batch, then return to collect it. By default a batch takes one hour of game time. With [Biological Aptitude](../powers/biological-aptitude) it takes one tenth of the configured time. Collecting a batch from a puzzle-based instrument has a 10% chance to require solving a new puzzle before the next treatment. The fixed Potentia and beacon treatments are exempt from that recalibration roll.

World administrators can adjust treatment time and recalibration chance with [gamerules](../configuration/gamerules#research-and-serums). Disabling the research requirement still leaves ingredient costs in place.
