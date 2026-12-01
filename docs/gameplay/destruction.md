# Destruction

Potentia can break, move, melt or ignite blocks when an ability or projectile supports that terrain effect. Block changes and damage to entities follow separate rules. A blast can still damage or knock back entities when its block damage is disabled.

## Destruction modes

Run `/potentia destruction` to check the current mode. A server operator can change it with one of these commands. The numeric `potentia:ability_destruction` gamerule controls the same setting.

| Mode | Command | Value | What happens |
| --- | --- | ---: | --- |
| Full | `/potentia destruction full` | 2 | Default for new worlds. All Potentia terrain actions are eligible, subject to their limits and protections. |
| Controlled | `/potentia destruction controlled` | 1 | Allows specific terrain interactions. General area destruction from explosions, flight impacts and similar attacks is disabled. |
| None | `/potentia destruction none` | 0 | Disables destructive Potentia terrain actions. Some abilities keep reversible effects, such as temporary frost terrain. |

Examples of actions allowed in **Controlled** include bullets breaking glass on a direct hit, Fire Arrows igniting a block face, a basic sonic attack shattering glass, Knifehand, moving blocks with a power, and using the advanced Laser Vision destruction ability on the block you aim at. Area destruction from explosive bullets, grenade blasts and Concussive Arrows requires **Full**.

## What determines which blocks break

- **Hardness.** A block can break if its hardness is at or below the attack's strength at that block. Physical moves can scale with your strength. Other attacks, such as beams or explosions, can use their own configured strength.
- **Shape and falloff.** An attack may check a single block, a sphere, a cone or another shape. Some area attacks lose block-breaking strength toward the edge. Some beams keep full strength along the centerline and lose strength to the sides. Where falloff is enabled, it affects the terrain hardness check. Entity damage and knockback use the attack's own rules.
- **Limits and protection.** An attack can limit how many blocks it breaks or which materials it affects. Player breaks still respect spawn protection and block-break permissions.
- **Drops.** When loot is enabled for an attack using shared destruction, each broken block has a 25% chance to drop its normal loot. Containers still release their stored items. Ordinary mining keeps its normal drop rules.

Older worlds with the former boolean setting migrate from enabled to **Full** or disabled to **None**. A saved legacy destruction-off toggle also migrates to **None**.

See [Gamerules](../configuration/gamerules#combat-and-world-effects) for related world settings.
