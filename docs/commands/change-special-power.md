# Change Special Power

## Reroll a power slot

```text
/potentia admin reroll_special_power 1 @s
```

This operator command picks a random eligible replacement for the power in slot 1. You can use slot 1, 2 or 3. The slot must be occupied. The command excludes powers the player already holds and preserves other slots, progress and inherited background genes. It updates the active power without a serum cycle for an already powered player.

## Assign a unique power

```text
/stockpile admin assign PlayerName 1
/powerManipulation admin assign PlayerName 1
```

Each command assigns the named power to the selected slot and transfers ownership away from any previous holder. Use these commands for [Stockpile](../powers/stockpile) and [Power Manipulation](../powers/power-manipulation). Stockpile Embers are tied to the Stockpile system.

## Edit a stored power ID

A Palladium attachment edit changes the saved genetic slot. It does not perform the active power swap or the ownership checks done by the Potentia commands. If you need both the old active power removed and a specific new genetic power activated, complete a successful [Debilis](../serums/debilis) removal first, edit the slot, then use a [Potentia serum](../serums/potentia) to reactivate the genetics. The serum's normal risks and requirements apply.

| Slot | Saved attachment |
| --- | --- |
| 1 | `potentia:px/special_power` |
| 2 | `potentia:px/special_power2` |
| 3 | `potentia:px/special_power3` |

For example, this sets the **stored** third slot to Sonic Scream:

```text
/palladium data-attachment set entity @s potentia:px/special_power3 8
```

## Built-in power IDs

| ID | Power |
| ---: | --- |
| 0 | Empty slot |
| 1 | Ocular Laser Emission |
| 2 | Cellular Regeneration |
| 3 | Claw Protrusion |
| 4 | Tachyokinesis |
| 5 | Aquatic Physiology |
| 6 | Translucency |
| 7 | Crystalized Carbon Skin |
| 8 | Sonic Scream |
| 9 | Enhanced Senses |
| 10 | Biokinesis |
| 11 | Viltrumite |
| 12 | Teleportation |
| 13 | Intangibility |
| 14 | Power Disruption |
| 15 | Clairvoyance |
| 16 | Power Absorption |
| 17 | Spatial Warping |
| 18 | Cellular Reinvigoration |
| 19 | Magnetokinesis |
| 20 | Umbrakinesis |
| 21 | Marksmanship |
| 22 | Pyrokinesis |
| 23 | Telepathy |
| 24 | Size Manipulation |
| 25 | Stockpile · use the dedicated assignment command |
| 26 | Creation |
| 27 | Shapeshift |
| 28 | Copy |
| 29 | Power Manipulation · use the dedicated assignment command |
| 30 | Cryokinesis |
| 31 | Transfer |
| 32 | Ocular Suppression |
| 33 | Alveolar Expansion |
| 34 | Potential |
| 35 | Shock Absorption |
| 36 | Genetic Imprint |
| 37 | Explosion |
| 38 | Anura Physiology |
| 39 | Dimensional Storage |
| 40 | Thermokinesis |
| 41 | Biological Aptitude |
| 42 | Telekinesis |
| 43 | Danger Sense |
| 44 | Solar Absorption |
| 45 | Ballistic Precision |
| 46 | Archery Aptitude |
| 47 | Adaptation |
| 48 | Space-Time Manipulation |
| 49 | Duplication |
| 50 | Tetrabrachial Physiology |
| 51 | Mechanical Intuitiveness |
| 52 | Electrokinesis |
| 53 | Matter Absorption |
| 54 | [Avian Physiology](../powers/avian-physiology) |
| 1001 | Negative Speedforce |
| 1002 | Enhanced Speedforce |
| 1003 | Hybrid Speedforce |
| 1004 | Speedforce |
| 1005 | Divine Speedforce |
| 1006 | Pure Speedforce |
| 1007 | Nullspeed |
| 1008 | Galaxy Speedforce |
| 1009 | Stockpile Embers · managed by Stockpile |

For changing powers through gameplay, see [DNA Segments](../research/dna-segments).
