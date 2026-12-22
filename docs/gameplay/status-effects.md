# Status Effects

Potentia adds effects that can suppress powers, disable equipment or change how a character moves. Duration depends on the source. [Serums](../serums/), [weaknesses](./weaknesses) and [special ammunition](../weapons/ammunition) can apply the same effect for different lengths of time.

See [Viruses](../research/viruses) for configurable infections that can apply symptoms, and [Antidotes](../research/antidotes) for their treatment.

## Genetic Destabilizer

This effect temporarily suppresses genetic powers. [Imminuere](../serums/imminuere) applies it for 10 minutes. Genetic Destabilizer ammunition applies level III for 10 seconds.

| Level | Effect |
| --- | --- |
| I | Suppresses special powers. Most physical enhancements remain. Genetic Flight and Recovery can also be suppressed. |
| II | Also suppresses most offensive and movement enhancements, including enhanced strength, speed and agility. Enhanced durability remains. |
| III | Also suppresses the remaining enhanced durability. |

Suppression ends when the effect expires. [Genetic Imprint](../powers/genetic-imprint) has separate resistance mechanics. See [Genetic Destabilizers](../research/genetic-destabilizers) for the injected chips.

## Electromagnetic Pulse (EMP)

| Level | Effect |
| --- | --- |
| I | Disables non-resistant cybernetics, injected destabilizers and worn electronic restraints. |
| II and higher | Also disables handheld electronic tools and controls. These include P.O.Y.H.U.G, the Genetic Analyzer, Gene Extractor, Genetic Isolator, Implanter, Electronic Key and held cuff or collar controls. |

[Electromagnetic Field Generators](../research/electromagnetic-field-generators) repeatedly apply level II within 16 blocks, or 32 blocks for the advanced generator. [Magnetokinesis](../powers/magnetokinesis) can apply level IV, which has the same device restrictions as level II. [EMP Arrows](../weapons/special-arrows) can also temporarily suppress nearby redstone.

## Movement and combat

| Effect | What it does |
| --- | --- |
| Blinded | Obscures a player's screen and repeatedly slows mobs. The Enhanced Senses unlock bypasses the screen overlay. |
| Frozen | Locks your view and stops horizontal movement. Right-click to break free for 20 stamina. At 20 or more attack damage, breaking free costs no stamina. |
| Shocked | At level I, reduces movement speed to 25%, subtracts 3 attack damage and sets Palladium flight and levitation speed to zero. |
| Slippery | Reduces traction so you slide on the ground. |
| Stasis | Stops horizontal motion and sets movement speed, jump strength and vanilla flying speed to zero. |
| Vibration | Adds a vibration visual. The standalone effect defines no stat modifiers. |
| Sun Exposure | Counts as artificial sunlight for relevant powers and traits, including [Solar Absorption](../powers/solar-absorption) and the Sunlight weakness. |

## Serum and exposure effects

| Effect | What it does |
| --- | --- |
| Cellular Stress | Restricts certain injections and prevents applying a new Weakness segment. The response depends on the serum. Recuperatio, for example, rejects a target who already has Cellular Stress. |
| Temporalis | Temporarily activates genetic attributes and powers. See [Temporalis](../serums/temporalis) for the duration and what happens when it expires. |
| Temporalis Sickness | Starts once temporary powers expire. Repeated use can increase its level and duration. The current sickness effect has no additional movement or damage penalty. |
| Titan | Increases [stamina recovery](./stamina). The strength of the increase depends on the [Titan variant](../serums/titan). |
| Recuperatio | Regrows missing natural limbs when the effect completes. Artificial replacements stay in place. |
| Radiation | Triggers radiation-related serum traits. Gamma Potentia can get a temporary boost while affected. |

Milk does not remove Genetic Destabilizer, Cellular Stress or Temporalis.
