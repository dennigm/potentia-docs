# Speedforce

Speedforce builds on [Tachyokinesis](./tachyokinesis). Use the Speed control to change how you move and buy individual techniques in the current variant's tree.

## Connect through Tachyokinesis

Unlock and select a connection in the Tachyokinesis tree, then take lightning damage while its conditions are met. Each connection replaces Tachyokinesis with the selected variant.

| Starting variant | Lightning conditions |
| --- | --- |
| [Speedforce](#standard-speedforce) | Hold a Potion of Swiftness. |
| [Negative Speedforce](./speedforce-negative) | Hold a Potion of Slowness. |
| [Enhanced Speedforce](./speedforce-enhanced) | Have the Speed effect active. |
| [Hybrid Speedforce](./speedforce-hybrid) | Have both Speed and Slowness active, with 8 HP or less. |

## Shared controls

Use your configured ability keys with the Speedforce ability list selected.

| Slot | Normal | While crouching |
| --- | --- | --- |
| 1 | **Speed** | **Speed** |
| 2 | **Speed Abilities** | **Speed Abilities** |
| 3 | Assigned technique | Separately assigned technique |
| 4 | **Phasing** | **Vibrating** |
| 5 | Assigned technique | Separately assigned technique |

Hold **Speed** and hold right-click to raise your speed, left-click to reset it to zero or scroll up for **Speed Boost** at speed level 30 or higher. Hold **Speed Abilities** and hold right-click to evade or hold left-click to use **Barrage**. Hold **Phasing** to pass through blocks, or crouch and press slot 4 to switch **Vibrating** on or off.

With superspeed active, ordinary food and drinks take at most **4 ticks (0.2 seconds)** to consume. This also works with [Tachyokinesis](./tachyokinesis).

## Assign techniques

1. Unlock the technique in your current Speedforce tree.
2. In chat, type `/speedforce slot <3|5> <normal|crouch> <technique|none>`. Press **Tab** after the posture to see eligible techniques.
3. Select the Speedforce ability list. Stand normally or crouch to match the assignment, then use the configured key for slot 3 or 5.

For example, `/speedforce slot 3 normal speed_smash` equips Speed Smash in slot 3 while standing. `/speedforce slot 5 crouch lightning_throw` equips Lightning Throw in slot 5 while crouching. Use `/speedforce slot 5 crouch none` to clear that assignment.

All four entries start empty. Each variant saves its assignments separately, and a technique can occupy only one entry per variant. End an active technique before changing its assignment. Cooldowns carry over when you move a technique.

You can unlock both techniques in each of the optional pairs. Later tiers still require at least one from each earlier pair. The Phasing branch still requires a choice between Wraith Touch and Vibration Combustion.

## Use assigned techniques

| Technique | ID | Input and requirements |
| --- | --- | --- |
| Speed Smash | `speed_smash` | Press its slot key to switch it on or off. Sprint on the ground at speed level 50 or higher to hit targets in your path. |
| Necksnap | `necksnap` | Hold its slot key and sprint at speed level 50 or higher to attack. Your running speed is reduced while held. |
| Lightning Throw | `lightning_throw` | Press its slot key at speed level 70 or higher. |
| Lightning Tornado | `lightning_tornado` | Press its slot key while moving at speed level 70 or higher. |
| Lightning Gauntlet | `lightning_gauntlet` | Hold its slot key. The beam starts after a short wind-up and stops when you release the key. |
| Infinite Mass Punch | `infinite_mass_punch` | Press its slot key while sprinting at speed level 80 or higher, then land a punch. |
| Time Remnant | `time_remnant` | Press its slot key to summon a temporary ally. Standard Speedforce requires speed level 80 or higher. |
| Dimension Rift | `dimension_rift` | Hold its slot key. Left-click to save the destination and right-click to open the rift. Standard Speedforce requires speed level 80 or higher. |

## Standard Speedforce

Standard Speedforce uses the shared techniques and can evolve into [Divine Speedforce](./speedforce-divine). Meet the prerequisites shown on **God of Speed** and unlock it for **2 Genetic Points**.

## Evolved variants

- [Divine Speedforce](./speedforce-divine)
- [Pure Speedforce](./speedforce-pure)
- [Nullspeed](./speedforce-null)
- [Galaxy Speedforce](./speedforce-galaxy)

## Abilities and unlocks

| Ability | What it does | Stamina | Cost | Prerequisite |
| --- | --- | --- | --- | --- |
| Toggle Sound Effect | Turn the speed sound effects on or off. | 0 | Free | — |
| Enhanced Reflexes | Evade incoming attacks while holding the Speed control and using the evasion input. | 8 per use | Automatic | Speed Increase 1 |
| Barrage | Strike a target repeatedly with rapid punches. | 7 every 10 ticks while active | Automatic | Enhanced Reflexes |
| Speed Smash | Hit targets by running into them at high speed. | 10 every 10 ticks while active | 30 skill points | Barrage |
| Speed Increase 1 | Raise the maximum selectable speed level. | — | 25 XP levels | — |
| Speed Increase 2 | Raise the maximum selectable speed level. | — | 40 skill points | Phasing; Barrage; Wraith Touch or Vibration Combustion; Speed Smash or Necksnap |
| Necksnap | Attack nearby targets while sprinting, with reduced running speed. | 12 every 10 ticks while active | 30 skill points | Barrage |
| Vibrating | Shake off basic Poison and hide your name while the effect is active. | 1 every 80 ticks while active | 15 skill points | Speed Increase 1 |
| Phasing | Pass through solid blocks while the phasing input is held. | 6 every 10 ticks while active | 30 skill points | Vibrating |
| Wraith Touch | Use a close-range phasing strike. Its behavior can change when holding an item. | 50 per use | 35 skill points | Phasing; Incompatible with Vibration Combustion |
| Vibration Combustion | Apply a phasing strike that triggers an explosion and can spread to nearby targets. | 65 per use | 35 skill points | Phasing; Incompatible with Wraith Touch |
| Lightning Throw | Throw a bolt of lightning at the target. | 60 per use | 50 skill points | Speed Increase 2 |
| Lightning Tornado | Generate a charged vortex that affects nearby targets. | 12 every 10 ticks while active | 50 skill points | Speed Increase 2 |
| Lightning Gauntlet | Channel lightning from your hand while the ability is active. | 11 every 10 ticks while active | 60 skill points | Speed Increase 2; Lightning Throw or Lightning Tornado |
| Infinite Mass Punch | Use a high-speed punch that also hits nearby targets. | 75 per use | 60 skill points | Speed Increase 2; Lightning Throw or Lightning Tornado |
| Time Remnant | Summon a temporary duplicate that fights alongside you. | 200 per use | 70 skill points | Speed Increase 2; Lightning Throw or Lightning Tornado; Lightning Gauntlet or Infinite Mass Punch |
| Dimension Rift | Save a destination and open a rift that carries nearby entities there. | 120 per use | 70 skill points | Speed Increase 2; Lightning Throw or Lightning Tornado; Lightning Gauntlet or Infinite Mass Punch |
| God of Speed | Evolve the standard Speedforce into Divine Speedforce. |  | 2 Genetic Points | Speed Increase 2; Lightning Throw or Lightning Tornado; Lightning Gauntlet or Infinite Mass Punch; Time Remnant or Dimension Rift |
| Toggle Eye Glow | Turn the Speedforce eye glow on or off. | 0 | Free | — |

## Controls

See [assigned technique controls](#use-assigned-techniques) for slots 3 and 5.

| Ability | Input | When available |
| --- | --- | --- |
| Speed | Hold ability key | — |
| Speed Abilities | Hold ability key | Enhanced Reflexes |
| Phasing | Hold ability key | Not (Genetic Destabilizer or Crouch) |
| Vibrating | Press ability key | Crouch |
| Decrease speed | Hold left-click with Speed active | Speed level 1 or higher |
| Speed sound effect | Scroll up with Speed active | Speed level 30 or higher |
| Enhanced Reflexes | Hold right-click with Speed Abilities active | — |
| Barrage | Hold left-click with Speed Abilities active | — |
| Increase speed | Hold right-click with Speed active | Not (Speed Increase 1 or Speed Increase 2) **or** Speed Increase 1; Before unlocking Speed Increase 2 **or** Speed Increase 2 |
| Wraith Touch | Hold left-click with Phasing active | — |
| Vibration Combustion | Left-click with Phasing active | — |
| Speed Boost | Scroll up with Speed active | Speed level 30 or higher |
| Wraith Touch with empty hand | Right-click with Wraith Touch active | Mainhand empty |
| Wraith Touch with held item | Right-click with Wraith Touch active | Not (Mainhand empty) |
