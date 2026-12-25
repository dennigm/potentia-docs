# Trello Migration

Inventory of all 102 active cards in the Potentia board export. This file lives outside `docs/` so it stays out of the player site and local search. Card IDs identify the source even when titles repeat.

| Status | Meaning |
| --- | --- |
| Pending | A destination is proposed. The article or site link is pending. |
| Migrated | The exported material is covered in an existing article. The code has yet to be checked. |
| Needs verification | A known source question or an existing preview article requires checking against the current mod. The target indicates whether the article exists. |
| Verified | The scope of the migrated guide was checked against the current development source. Follow-up coverage is noted separately. |
| Excluded | The card is board metadata without a player-facing destination. |

`docs/` paths are existing articles. Other paths are proposed routes and may change once their names are verified. Move rows through the statuses as articles are edited, and replace Trello links in guides once their destination exists.

## Follow-up source checks

Existing entries marked **Needs verification** still require source checks or live gameplay tests. Power articles also flag stale or unresolved stamina costs in their tables.

## General (11)

| Trello card | Destination | Status | Notes |
| --- | --- | --- | --- |
| [What is Potentia?](https://trello.com/c/0mLJ9esW) | `docs/getting-started/index.md` | Verified | Core premise verified. Recheck legacy progression limits with the Gameplay articles. |
| [General](https://trello.com/c/olyz1gIL) | `docs/getting-started/index.md` | Migrated | System overview. See the linked Gameplay topics for future detail. |
| [Stamina](https://trello.com/c/htoH2EFw) | `docs/gameplay/stamina.md` | Verified | Recovery, training paths, exhaustion and the separate death penalties checked. |
| [Genetic Points](https://trello.com/c/nBjncGol) | `docs/gameplay/genetic-points.md` | Verified | Initial balance, DNA costs, weakness rewards, Potential and exosuit unlock checked. |
| [Destruction](https://trello.com/c/KSTI0c5N) | `docs/gameplay/destruction.md` | Verified | Current source uses Full, Controlled and None. Checked hardness, falloff and loot behavior. |
| [Getting Started](https://trello.com/c/ZtUdWIks) | `docs/getting-started/becoming-a-superhuman.md` | Verified | First transformation checked against the development source. Later progression belongs to the linked topics. |
| [Short Info About The Trello Page](https://trello.com/c/Gy5nKLIx) | — | Excluded | Board instructions. No site article planned. |
| [Addon Support](https://trello.com/c/maShjpos) | `docs/configuration/addon-support.md` | Verified | Checked registry directories, startup loading and add-on ID requirements. |
| [Lore](https://trello.com/c/RG4bvgkN) | `docs/lore/index.md` | Migrated | Preserves the setting's explanation of dormant powers, mutation limits and power storage. |
| [Discord](https://trello.com/c/QVmxrZsX) | `docs/community/index.md` | Migrated | The invite code matches the official Potentia CurseForge listing. Direct invite acceptance was not tested. |
| [Patreon](https://trello.com/c/T7YM4JKd) | `docs/community/index.md` | Verified | Confirmed the creator's public profile and test-build description. |

## Serums (8)

| Trello card | Destination | Status | Notes |
| --- | --- | --- | --- |
| [General](https://trello.com/c/n0Ri8UTS) | `docs/serums/index.md` | Verified | All seven families are linked. Shared injection and vial instructions checked. |
| [Potentia](https://trello.com/c/wJb7ZaFi) | `docs/serums/potentia.md` | Verified | Ten variants, outcome rolls, implemented traits and production recipes checked. Historical lore can be migrated separately. |
| [Debilis](https://trello.com/c/EAO2DOb4) | `docs/serums/debilis.md` | Verified | Four variants, health scaling, outcomes and repeat recipes checked. Historical lore can be migrated separately. |
| [Imminuere](https://trello.com/c/PWqpwwyh) | `docs/serums/imminuere.md` | Verified | Three suppression levels, recipe gates, duration and Minor batch size checked. |
| [Temporalis](https://trello.com/c/7gPaDoMg) | `docs/serums/temporalis.md` | Verified | Four batch recipes and illness timing checked. Sickness levels exist but do not apply the symptoms from the lore. |
| [Titan](https://trello.com/c/dhwfEO7U) | `docs/serums/titan.md` | Verified | Both variants, stamina cost, Cellular Stress response and recipes checked. The lore's post-expiry debuffs are not in the current handler. |
| [Recuperatio](https://trello.com/c/biDqyKNT) | `docs/serums/recuperatio.md` | Verified | Natural limb restoration, Cellular Stress and Cellular Regeneration DNA recipe checked. |
| [Incrementum](https://trello.com/c/pKjRAp76) | `docs/serums/incrementum.md` | Verified | Player development, supported mob maturation, Cellular Stress and Potential DNA recipe checked. |

## Basics (6)

| Trello card | Destination | Status | Notes |
| --- | --- | --- | --- |
| [Attributes](https://trello.com/c/nBq6DndQ) | `docs/gameplay/attributes.md` | Verified | Traits, tiers, activation and training checked. Old stat ceilings omitted where they differ or depend on other modifiers. |
| [Base Abilities](https://trello.com/c/iLXljLdw) | `docs/gameplay/base-abilities.md` | Verified | Current Combat Specialist technique roster, unlock prices and slot commands checked. |
| [Genetic Defects](https://trello.com/c/874PRVLQ) | `docs/gameplay/genetic-defects.md` | Verified | All 13 registered defects, transformation and clearing checked. Legacy Loss of Arm is not a separate defect in the current registry. |
| [Weaknesses](https://trello.com/c/ozu9jRGl) | `docs/gameplay/weaknesses.md` | Verified | Acquisition, stored slots, grouped elemental variants, triggers and rewards checked. |
| [Effects](https://trello.com/c/nV2eZMd9) | `docs/gameplay/status-effects.md` | Verified | Checked the suppression levels and added effects introduced after the export. |
| [Attribute Limiters](https://trello.com/c/Pm7PYrZw) | `docs/gameplay/attribute-limiters.md` | Verified | Both command names, the five supported attributes and raw stat reduction checked. |

## Special Powers (55)

| Trello card | Destination | Status | Notes |
| --- | --- | --- | --- |
| [General](https://trello.com/c/nHEzy2JS) | `docs/powers/index.md` | Verified | All 54 powers have local articles in the original board order. |
| [Transfer](https://trello.com/c/ayLYJfxK) | `docs/powers/transfer.md` | Needs verification | Individual article based on the current power definition. Verify advanced controls and interactions as the guide expands. |
| [Shapeshft](https://trello.com/c/5vaQ0nZG) | `docs/powers/shapeshifting.md` | Needs verification | Individual article based on the current power definition. Verify advanced controls and interactions as the guide expands. |
| [Enhanced Senses](https://trello.com/c/aL4lIgmi) | `docs/powers/enhanced-senses.md` | Needs verification | Individual article based on the current power definition. Verify advanced controls and interactions as the guide expands. |
| [Alveolar Expansion](https://trello.com/c/3Wejv36Q) | `docs/powers/alveolar-expansion.md` | Needs verification | Individual article based on the current power definition. Verify advanced controls and interactions as the guide expands. |
| [Biological Aptitude](https://trello.com/c/be5seX98) | `docs/powers/biological-aptitude.md` | Verified | Advanced scans, isolation, repeat processing and breeding command checked. |
| [Tetrabrachial Physiology](https://trello.com/c/lJPgwruE) | `docs/powers/tetrabrachial-physiology.md` | Needs verification | Individual article based on the current power definition. Verify advanced controls and interactions as the guide expands. |
| [Archery Aptitude](https://trello.com/c/Jl1fcw70) | `docs/powers/archery-aptitude.md` | Needs verification | Individual article based on the current power definition. Verify advanced controls and interactions as the guide expands. |
| [Marksmanship](https://trello.com/c/WhQffzUZ) | `docs/powers/marksmanship.md` | Needs verification | Individual article based on the current power definition. Verify advanced controls and interactions as the guide expands. |
| [Ballistic Precision](https://trello.com/c/DlhSikWd) | `docs/powers/ballistic-precision.md` | Needs verification | Individual article based on the current power definition. Verify advanced controls and interactions as the guide expands. |
| [Dimensional Storage](https://trello.com/c/vRg6NNQe) | `docs/powers/dimensional-storage.md` | Needs verification | Individual article based on the current power definition. Verify advanced controls and interactions as the guide expands. |
| [Clairvoyance](https://trello.com/c/tW3NrV5J) | `docs/powers/clairvoyance.md` | Needs verification | Individual article based on the current power definition. Verify advanced controls and interactions as the guide expands. |
| [Danger Sense](https://trello.com/c/uMRkKYJ3) | `docs/powers/danger-sense.md` | Needs verification | Individual article based on the current power definition. Verify advanced controls and interactions as the guide expands. |
| [Translucency](https://trello.com/c/gnLJUNPW) | `docs/powers/translucency.md` | Needs verification | Individual article based on the current power definition. Verify advanced controls and interactions as the guide expands. |
| [Anura Physiology](https://trello.com/c/JeOQ8Imv) | `docs/powers/anura-physiology.md` | Needs verification | Individual article based on the current power definition. Verify advanced controls and interactions as the guide expands. |
| [Genetic Imprint](https://trello.com/c/ZnmvZmmy) | `docs/powers/genetic-imprint.md` | Needs verification | Individual article based on the current power definition. Verify advanced controls and interactions as the guide expands. |
| [Teleportation](https://trello.com/c/j1aFlGDn) | `docs/powers/teleportation.md` | Needs verification | Individual article based on the current power definition. Verify advanced controls and interactions as the guide expands. |
| [Claw Protrusion](https://trello.com/c/xdpshNWD) | `docs/powers/claw-protrusion.md` | Needs verification | Individual article based on the current power definition. Verify advanced controls and interactions as the guide expands. |
| [Shock Absorption](https://trello.com/c/D53btLCA) | `docs/powers/shock-absorption.md` | Needs verification | Individual article based on the current power definition. Verify advanced controls and interactions as the guide expands. |
| [Size Manipulation](https://trello.com/c/Bx1UUiuO) | `docs/powers/size-manipulation.md` | Needs verification | Individual article based on the current power definition. Verify advanced controls and interactions as the guide expands. |
| [Crystalized Carbon Skin](https://trello.com/c/scdWhmZc) | `docs/powers/crystalized-carbon-skin.md` | Needs verification | Individual article based on the current power definition. Verify advanced controls and interactions as the guide expands. |
| [Duplication](https://trello.com/c/l2oMoy8w) | `docs/powers/duplication.md` | Needs verification | Individual article based on the current power definition. Verify advanced controls and interactions as the guide expands. |
| [Sonic Scream](https://trello.com/c/iBGi9uBO) | `docs/powers/sonic-scream.md` | Needs verification | Individual article based on the current power definition. Verify advanced controls and interactions as the guide expands. |
| [Matter Absorption](https://trello.com/c/2vYYIBiz) | `docs/powers/matter-absorption.md` | Needs verification | Individual article based on the current power definition. Verify advanced controls and interactions as the guide expands. |
| [Aquatic Physiology](https://trello.com/c/P0m2XWzG) | `docs/powers/aquatic-physiology.md` | Needs verification | Individual article based on the current power definition. Verify advanced controls and interactions as the guide expands. |
| [Intangibility](https://trello.com/c/Z9TJH6bj) | `docs/powers/intangibility.md` | Needs verification | Individual article based on the current power definition. Verify advanced controls and interactions as the guide expands. |
| [Tachyokinesis](https://trello.com/c/EFlYEcAD) | `docs/powers/tachyokinesis.md` | Needs verification | Individual article based on the current power definition. Verify advanced controls and interactions as the guide expands. |
| [Umbrakinesis](https://trello.com/c/FWgTARoq) | `docs/powers/umbrakinesis.md` | Needs verification | Individual article based on the current power definition. Verify advanced controls and interactions as the guide expands. |
| [Potential](https://trello.com/c/0JIKporC) | `docs/powers/potential.md` | Verified | The tree grants 14 Genetic Points once. |
| [Copy](https://trello.com/c/1InI3MF8) | `docs/powers/copy.md` | Needs verification | Individual article based on the current power definition. Verify advanced controls and interactions as the guide expands. |
| [Power Disruption](https://trello.com/c/qol2AAml) | `docs/powers/power-disruption.md` | Needs verification | Individual article based on the current power definition. Verify advanced controls and interactions as the guide expands. |
| [Solar Absorption](https://trello.com/c/kaG9aPBf) | `docs/powers/solar-absorption.md` | Needs verification | Individual article based on the current power definition. Verify advanced controls and interactions as the guide expands. |
| [Teleptathy](https://trello.com/c/ljXseHVF) | `docs/powers/telepathy.md` | Needs verification | Individual article based on the current power definition. Verify advanced controls and interactions as the guide expands. |
| [Ocular Suppresion](https://trello.com/c/lc1lQbLe) | `docs/powers/ocular-suppression.md` | Needs verification | Individual article based on the current power definition. Verify advanced controls and interactions as the guide expands. |
| [Spatial Warping](https://trello.com/c/zHm10t8e) | `docs/powers/spatial-warping.md` | Needs verification | Individual article based on the current power definition. Verify advanced controls and interactions as the guide expands. |
| [Pyrokinesis](https://trello.com/c/qs0Q0jHH) | `docs/powers/pyrokinesis.md` | Needs verification | Individual article based on the current power definition. Verify advanced controls and interactions as the guide expands. |
| [Cryokinesis](https://trello.com/c/ru9wLzus) | `docs/powers/cryokinesis.md` | Needs verification | Individual article based on the current power definition. Verify advanced controls and interactions as the guide expands. |
| [Laser Vision](https://trello.com/c/nhGqLjUq) | `docs/powers/laser-vision.md` | Needs verification | Individual article based on the current power definition. Verify advanced controls and interactions as the guide expands. |
| [Cellular Reinvigoration](https://trello.com/c/XUYfiQ8b) | `docs/powers/cellular-reinvigoration.md` | Verified | Recovery tiers, costs and progression checked. Saturation is granted at the final tier. |
| [Electrokinesis](https://trello.com/c/NTVNalRX) | `docs/powers/electrokinesis.md` | Needs verification | Individual article based on the current power definition. Verify advanced controls and interactions as the guide expands. |
| [Explosion](https://trello.com/c/JzbLSDA7) | `docs/powers/explosion.md` | Needs verification | Individual article based on the current power definition. Verify advanced controls and interactions as the guide expands. |
| [Thermokinesis](https://trello.com/c/UVohj5md) | `docs/powers/thermokinesis.md` | Needs verification | Individual article based on the current power definition. Verify advanced controls and interactions as the guide expands. |
| [Magnetokinesis](https://trello.com/c/E0fYbia5) | `docs/powers/magnetokinesis.md` | Needs verification | Individual article based on the current power definition. Verify advanced controls and interactions as the guide expands. |
| [Creation](https://trello.com/c/e3K1wxjp) | `docs/powers/creation.md` | Needs verification | Individual article based on the current power definition. Verify advanced controls and interactions as the guide expands. |
| [Mechanical Intuitiveness](https://trello.com/c/vzrghNE5) | `docs/exosuits/engineering.md` | Needs verification | Keep this route stable when adding a powers index. |
| [Telekinesis](https://trello.com/c/FFe5E37D) | `docs/powers/telekinesis.md` | Needs verification | Individual article based on the current power definition. Verify advanced controls and interactions as the guide expands. |
| [Speedforce](https://trello.com/c/LuYRD8fn) | `docs/powers/speedforce.md` | Needs verification | Family guide and seven variant pages. Check individual techniques in-game. |
| [Biokinesis](https://trello.com/c/VvH5CHWS) | `docs/powers/biokinesis.md` | Needs verification | Individual article based on the current power definition. Verify advanced controls and interactions as the guide expands. |
| [Cellular Regeneration](https://trello.com/c/onMD8beI) | `docs/powers/cellular-regeneration.md` | Verified | Current lethal-hit check, recovery controls, healing tiers and unlock requirements checked. |
| [Viltrumite](https://trello.com/c/oLXACMxZ) | `docs/powers/viltrumite.md` | Needs verification | Individual article based on the current power definition. Verify advanced controls and interactions as the guide expands. |
| [Adaptation](https://trello.com/c/2XFPI7Uc) | `docs/powers/adaptation.md` | Needs verification | Individual article based on the current power definition. Verify advanced controls and interactions as the guide expands. |
| [Space-Time Manipulation](https://trello.com/c/QrHiJsrs) | `docs/powers/space-time-manipulation.md` | Needs verification | Individual article based on the current power definition. Verify advanced controls and interactions as the guide expands. |
| [Power Absorption](https://trello.com/c/xdNL7oRx) | `docs/powers/power-absorption.md` | Needs verification | Individual article based on the current power definition. Verify advanced controls and interactions as the guide expands. |
| [Power Manipulation](https://trello.com/c/aYUCkfJT) | `docs/powers/power-manipulation.md` | Needs verification | Individual article based on the current power definition. Verify advanced controls and interactions as the guide expands. |
| [Stockpile](https://trello.com/c/gqLU0s6G) | `docs/powers/stockpile.md` | Needs verification | Individual article based on the current power definition. Verify advanced controls and interactions as the guide expands. |

## Research and Development (9)

| Trello card | Destination | Status | Notes |
| --- | --- | --- | --- |
| [General](https://trello.com/c/Brxnsh5l) | `docs/research/index.md` | Verified | Overview links to the computer and serum workflow. |
| [Nucleotides](https://trello.com/c/siN2QKQ0) | `docs/research/nucleotides.md` | Verified | Trait extraction, tier selection and upgrade recipes checked. |
| [DNA-Segments](https://trello.com/c/a7yMpH0o) | `docs/research/dna-segments.md` | Verified | Rerolls exclude owned powers. Adding a random power requires space in slot 2 or 3. |
| [Research Computer](https://trello.com/c/rWsn7GDV) | `docs/research/research-computer.md` | Verified | Recipe, tab names and visible progress checked against the current development source. |
| [Serum - Research & Processing](https://trello.com/c/2U3dK90S) | `docs/research/serum-research.md` | Verified | Both formula lines, predecessor checks and production checked. Instrument instructions are linked. |
| [Genetics Research](https://trello.com/c/ivIkS6pp) | `docs/research/genetics-research.md` | Verified | Observation, thresholds and scan conditions checked against the current development source. |
| [Utility](https://trello.com/c/Y6uIDHe8) | `docs/research/equipment.md` | Verified | Handheld tool functions and commands checked. The article also covers the eight assigned instruments. |
| [Genetic Destabilizers](https://trello.com/c/tpDIinMS) | `docs/research/genetic-destabilizers.md` | Verified | The block uses a box and has a loot table. Cuffs and collar now use separate code commands. |
| [Cybernetic Station](https://trello.com/c/4xiXTYr9) | `docs/cybernetics/station.md` | Needs verification |  |

## Other (7)

| Trello card | Destination | Status | Notes |
| --- | --- | --- | --- |
| [Cybernetics](https://trello.com/c/eQattPm7) | `docs/cybernetics/index.md` | Needs verification | The equipment directory covers all 59 entries in the current Cybernetics registry. Yaka Centauri is documented under Operating Systems using the current development implementation. Separate stability and surgery rules retain their own source checks. |
| [AI](https://trello.com/c/WhFEArK5) | `docs/ai/index.md` | Needs verification | Existing articles preserve the proposed status of terminal limits. |
| [Guns](https://trello.com/c/bApyhMSN) | `docs/weapons/guns.md` and linked weapon and ammo pages | Verified | Glock 18, M4 Carbine and SSG 08 base damage changed from 6/8/20 in Trello to 7/9/25 in the weapon registry. Reload checks the Bullet Belt and main inventory before the offhand. The eight current guns can also be crafted. |
| [Modular Exosuits](https://trello.com/c/qCjXMzoH) | `docs/exosuits/index.md` | Verified | Checked the current model/deployment table, public service and production rules, and RF generation, transfer and storage. |
| [Humans](https://trello.com/c/RIekEOuY) | `docs/world/humans.md` | Verified | Checked curing time, recruitment, equipment, child development, trust and the age-13 combat threshold. |
| [Breeding](https://trello.com/c/pVtWXOcc) | `docs/world/breeding.md` | Verified | Checked family commands, cooldown, numeric and categorical inheritance, dormant genes per parent contribution and the one mutation roll per child. |
| [Mobs with Powers](https://trello.com/c/3wiFjIh7) | `docs/world/mobs-with-powers.md` | Verified | Current spawn default is 0.2% instead of the card's 1%. Checked spawn reasons, talent and current mob combat eligibility. |

## Commands (6)

| Trello card | Destination | Status | Notes |
| --- | --- | --- | --- |
| [General](https://trello.com/c/SuApuBeO) | `docs/commands/index.md` | Verified | Added the current player and operator command entry points. |
| [Gamerules](https://trello.com/c/l0zQC13K) | `docs/configuration/gamerules.md` | Verified | Checked all 22 registered rules, including numeric destruction modes. |
| [Change Special Power](https://trello.com/c/pGbe9wE2) | `docs/commands/change-special-power.md` | Verified | Updated power IDs, corrected slot 3, and documented admin reroll and unique assignment. |
| [Genetic Points](https://trello.com/c/vkegYnZm) | `docs/commands/genetic-points.md` | Verified | Checked the integer balance attachment and starting-value gamerule. |
| [Stamina](https://trello.com/c/P6v9XQaK) | `docs/commands/stamina.md` | Verified | Checked the current and maximum stamina attachments and admin refill. |
| [Skillpoints](https://trello.com/c/WwWTVaU2) | `docs/commands/skill-points.md` | Verified | Added the Combat Specialist and special-power balance references. |

## Vibranium Shield addition

Added `docs/weapons/shields.md` and `docs/weapons/vibranium-shield.md` under Weapons > Shields. Verified against the current Java implementation (`VibraniumShield`, `VibraniumShieldFinishRecipe`, `ShieldFlight`, `ThrowPhysics`, `ThrownItem`, and `VibraniumShieldBlockMixin`), the crafting recipe and the implementation record `docs/vibranium-shield.md` in the private mod project. The guide reflects implemented Back Curios support, four finalized pattern mappings, seven dye channels, current strength scaling and physical return/embedding rules rather than the earlier planning values. No private source was copied to the public guide. Documentation checks do not substitute for in-game testing.

## Source Checks for Getting Started

The export mentions crafting researched serum with nucleotides. The current development build produces serum vials through the Serum Synthesizer. Players can then fill a syringe from the vial. The starter guide follows that workflow.

The DNA Segments guide verifies power changes and the Weakness segment against the current source. The random addition recipe uses slots 2 and 3, which is narrower than a universal three-power cap. Broader progression rules still belong in Gameplay.

## Source Checks for Research and Development

The current development build uses a fixed reagent for Potentia and an active beacon for Gamma Potentia. The randomized assignments from Trello apply to instrument stages. Serum-result scans have no deadline. One-hour treatment and the recalibration chance apply to repeat machine work, while production through the Serum Synthesizer is immediate.

## Source Checks for Gameplay

Development loss defaults to 0.5%, separate from the 2% maximum stamina loss. The current Prodigy conditions skip exactly 800 maximum stamina. The Combat Specialist tree uses the current technique list and skillpoint prices. Potential also awards Genetic Points. The exosuit unlock needs at least four points and spends the full remaining balance. The current weakness roll excludes a second variant of an element and preserves stored slots when Potentia is removed.

## Source Checks for Special Powers

The 54 power articles and seven Speedforce variant articles explain ability effects, controls and unlocks. The tables pair each effect with its price and prerequisites. Passive powers can explain their effects in prose. The descriptions draw on Trello and the current power definitions. Further verification means testing live gameplay, including multi-step interactions and variants.
