# Vibranium Shield

A round shield that blocks attacks, strikes enemies and ricochets between targets before attempting to return. Anyone can craft and use it without a power.

| Property | Value |
| --- | --- |
| Melee damage bonus | +5 attack damage in the main hand |
| Throw damage | 8 base damage + the user's own attack strength, before other modifiers |
| Maximum bounces | 4 |
| Knockback reduction when blocking | 40% |
| Durability | Unbreakable |
| Enchantments | Not supported |
| Equipment | Main hand, offhand or Back Curios slot |

Ordinary shield use costs no stamina or RF. [Ballistic Precision](../powers/ballistic-precision) techniques retain their own costs and modifiers when used to throw it. Held-item damage bonuses do not count as the user's own strength for throw damage or embedding.

## Controls

| Action | Input |
| --- | --- |
| Block | Hold right-click with the shield in either hand. |
| Throw | Left-click while blocking. Throws the shield being used to block. |
| Strong throw | Crouch and left-click while blocking. Adds knockback and can embed the shield in a block. |
| Retrieve an embedded shield | Right-click the shield where it is stuck. |
| Carry on the back | Place the shield in the Back Curios slot. This does not provide passive protection. |

## Blocking

Protects against frontal melee attacks, including axes, compatible bullets and arrows, beams and explosions with a usable incoming direction. Attacks from behind and damage that bypasses shields still affect the player.

Blocking has the normal shield movement slowdown and a 0.25-second startup delay. Axes cannot disable it. A blocked attack deals no damage, but still applies 60% of its ordinary knockback. The shield does not reflect attacks.

## Throwing and return

The shield spins through the air, collides with terrain and can bounce up to four times. After impact, it can redirect toward a nearby hostile or a target you recently attacked. Assistance is limited to targets within 8 blocks of the impact and a modest correction to the bounce direction; it does not automatically seek unrelated passive animals or pets. Direct hits still follow normal combat and PvP rules.

After contact, the shield attempts a physical return when it has a clear route. It cannot pass through walls. A complete miss falls to the ground instead of returning automatically. Retrieve it yourself if terrain prevents a return.

Each target can be damaged once per throw, including the return journey. A new target can be hit on the way back, but the shield does not seek additional enemies once it is returning. It never damages its thrower.

A successful return goes to the original hand if free, otherwise inventory. If neither has room, the shield drops on the ground. Logging out leaves an airborne or embedded shield in the world rather than recalling it. It does not keep chunks loaded.

[Ballistic Precision](../powers/ballistic-precision) provides its existing trajectory preview and throwing techniques. Piercing Throw retains entity penetration, and a planned Ricochet route takes priority over embedding at its selected block contacts.

## Strong throws and embedding

Crouch throws deal the same damage as normal throws but add knockback. They can stick in a block whose hardness is no greater than the user's own attack strength at launch. Held-item bonuses are excluded, and unbreakable blocks cannot be used. Harder blocks bounce the shield away. The shield does not destroy terrain.

Right-click an embedded shield to take it into a free hand, otherwise inventory. If neither has room, it stays embedded. Removing its supporting block drops the shield with its colors and pattern preserved. There is no remote recall for an embedded shield.

## Crafting

Surround **1 Leather** with **8 Vibranium Ingots** in a crafting table.

| | | |
| --- | --- | --- |
| Vibranium Ingot | Vibranium Ingot | Vibranium Ingot |
| Vibranium Ingot | Leather | Vibranium Ingot |
| Vibranium Ingot | Vibranium Ingot | Vibranium Ingot |

Dropped shields do not burn in fire or lava, but still follow normal item despawning rules.

## Patterns and colors

Combine the shield with one of these items in a crafting table to select a pattern. The pattern item is returned and can be reused. The shield starts with the rings pattern.

| Pattern item | Livery |
| --- | --- |
| Honeycomb | Rings |
| Firework Star | Star |
| White Banner | Carter-style flag |
| Stick | Nordic cross |
| Blue Banner | Vertical tricolor |
| Red Banner | Horizontal tricolor |

## Dyeing the shield

To dye it, place the shield in the center of a crafting table and put dyes around it. The dye's position selects the color region:

| Dye position relative to shield | Color region |
| --- | --- |
| Above or upper-left | Outer ring and physical rim |
| Left | Second ring |
| Right | Third ring |
| Lower-right | Center background or first stripe |
| Upper-right | Star, flag border or middle stripe |
| Below | Both leather straps |
| Lower-left | Flag cross or third stripe |

Some regions only appear on particular liveries. Carter and Nordic patterns place the flag within the center disc, with separate outer rings. Metal strap mounts remain metallic. Colors appear on the held, thrown and back-worn shield, and changing the pattern preserves its stored colors and custom name.

## Tricolor patterns

Craft the shield with a **Blue Banner** for vertical stripes or a **Red Banner** for horizontal stripes. Then place the shield in the center of the crafting table and dye each stripe separately. The three rings keep their own colors.

| Dye slot | Vertical stripes | Horizontal stripes |
| --- | --- | --- |
| Lower-right | Blue by default | White by default |
| Upper-right | White by default | Blue by default |
| Lower-left | Red by default | Red by default |

For example, to change only the middle stripe, place one dye in the upper-right corner. Switching banners keeps any dyes you have already applied. Only undyed stripes use the new pattern's default colors.
