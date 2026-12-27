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
| 1 | [Ocular Laser Emission](../powers/laser-vision) |
| 2 | [Cellular Regeneration](../powers/cellular-regeneration) |
| 3 | [Claw Protrusion](../powers/claw-protrusion) |
| 4 | [Tachyokinesis](../powers/tachyokinesis) |
| 5 | [Aquatic Physiology](../powers/aquatic-physiology) |
| 6 | [Translucency](../powers/translucency) |
| 7 | [Crystalized Carbon Skin](../powers/crystalized-carbon-skin) |
| 8 | [Sonic Scream](../powers/sonic-scream) |
| 9 | [Enhanced Senses](../powers/enhanced-senses) |
| 10 | [Biokinesis](../powers/biokinesis) |
| 11 | [Viltrumite](../powers/viltrumite) |
| 12 | [Teleportation](../powers/teleportation) |
| 13 | [Intangibility](../powers/intangibility) |
| 14 | [Power Disruption](../powers/power-disruption) |
| 15 | [Clairvoyance](../powers/clairvoyance) |
| 16 | [Power Absorption](../powers/power-absorption) |
| 17 | [Spatial Warping](../powers/spatial-warping) |
| 18 | [Cellular Reinvigoration](../powers/cellular-reinvigoration) |
| 19 | [Magnetokinesis](../powers/magnetokinesis) |
| 20 | [Umbrakinesis](../powers/umbrakinesis) |
| 21 | [Marksmanship](../powers/marksmanship) |
| 22 | [Pyrokinesis](../powers/pyrokinesis) |
| 23 | [Telepathy](../powers/telepathy) |
| 24 | [Size Manipulation](../powers/size-manipulation) |
| 25 | [Stockpile](../powers/stockpile) · use the dedicated assignment command |
| 26 | [Creation](../powers/creation) |
| 27 | [Shapeshift](../powers/shapeshifting) |
| 28 | [Copy](../powers/copy) |
| 29 | [Power Manipulation](../powers/power-manipulation) · use the dedicated assignment command |
| 30 | [Cryokinesis](../powers/cryokinesis) |
| 31 | [Transfer](../powers/transfer) |
| 32 | [Ocular Suppression](../powers/ocular-suppression) |
| 33 | [Alveolar Expansion](../powers/alveolar-expansion) |
| 34 | [Potential](../powers/potential) |
| 35 | [Shock Absorption](../powers/shock-absorption) |
| 36 | [Genetic Imprint](../powers/genetic-imprint) |
| 37 | [Explosion](../powers/explosion) |
| 38 | [Anura Physiology](../powers/anura-physiology) |
| 39 | [Dimensional Storage](../powers/dimensional-storage) |
| 40 | [Thermokinesis](../powers/thermokinesis) |
| 41 | [Biological Aptitude](../powers/biological-aptitude) |
| 42 | [Telekinesis](../powers/telekinesis) |
| 43 | [Danger Sense](../powers/danger-sense) |
| 44 | [Solar Absorption](../powers/solar-absorption) |
| 45 | [Ballistic Precision](../powers/ballistic-precision) |
| 46 | [Archery Aptitude](../powers/archery-aptitude) |
| 47 | [Adaptation](../powers/adaptation) |
| 48 | [Space-Time Manipulation](../powers/space-time-manipulation) |
| 49 | [Duplication](../powers/duplication) |
| 50 | [Tetrabrachial Physiology](../powers/tetrabrachial-physiology) |
| 51 | [Mechanical Intuitiveness](../exosuits/engineering) |
| 52 | [Electrokinesis](../powers/electrokinesis) |
| 53 | [Matter Absorption](../powers/matter-absorption) |
| 54 | [Avian Physiology](../powers/avian-physiology) |
| 55 | [Luck](../powers/luck) |
| 1001 | [Negative Speedforce](../powers/speedforce-negative) |
| 1002 | [Enhanced Speedforce](../powers/speedforce-enhanced) |
| 1003 | [Hybrid Speedforce](../powers/speedforce-hybrid) |
| 1004 | [Speedforce](../powers/speedforce) |
| 1005 | [Divine Speedforce](../powers/speedforce-divine) |
| 1006 | [Pure Speedforce](../powers/speedforce-pure) |
| 1007 | [Nullspeed](../powers/speedforce-null) |
| 1008 | [Galaxy Speedforce](../powers/speedforce-galaxy) |
| 1009 | [Stockpile Embers](../powers/stockpile) · managed by Stockpile |

For changing powers through gameplay, see [DNA Segments](../research/dna-segments).
