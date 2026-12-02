# Depowerment Emitters

A Depowerment Emitter sends pulses of [Genetic Destabilizer](../gameplay/status-effects#genetic-destabilizer) from its front face. Use it to suppress powers in a doorway or along a passage.

| Variant | Effect on hit | Pulse color |
| --- | --- | --- |
| Minor Depowerment Emitter | Genetic Destabilizer I suppresses special powers. Most physical enhancements remain. | Yellow |
| Major Depowerment Emitter | Genetic Destabilizer II also suppresses most offensive and movement enhancements. Enhanced durability remains. | Orange |

## Placement and operation

1. Place the emitter with the speaker face pointing into the area you want to cover. The front faces you when placed. It can face up or down.
2. Supply any redstone signal. A lever lets you switch the emitter manually. A [Potentia Detector](./potentia-detector) can switch it on when a powered player or mob passes.
3. While powered, it sends one pulse every **20 game ticks** (once per second at 20 TPS). Each pulse travels **5 blocks** from the front face in a cone that widens to a **1.5-block radius**. Solid block collision stops a pulse from reaching a target behind cover.

Each hit applies the effect for **60 game ticks** (3 seconds at 20 TPS). Repeated hits can keep a target suppressed. Any living entity can be hit, including the player who placed the block and allied mobs. Turning off the signal stops new pulses. A pulse already emitted can finish, and its effect expires normally.

## Burnout

Both variants break and drop nothing once they have been powered for **more than 600 consecutive game ticks** (30 seconds at 20 TPS). Turning off the redstone input resets the timer. [EMP II or higher](../gameplay/status-effects#electromagnetic-pulse-emp) shuts off the emitter and resets its timer even if the redstone signal is still on. Saving and reloading preserves the timer.

## Crafting

Use a crafting table. Use a **Minor Imminuere Vial** for the Minor emitter or a **Major Imminuere Vial** for the Major emitter.

| Left | Center | Right |
| --- | --- | --- |
| Iron Ingot | Note Block | Iron Ingot |
| Advanced Electronics | Matching Imminuere Vial | Advanced Electronics |
| Iron Ingot | Mechanical Frame | Iron Ingot |

Each recipe makes one emitter. It runs on redstone without using extra vials. Mine it with a pickaxe before it burns out to recover the block. In Creative, both variants are in **Utility**.

See [Imminuere](../serums/imminuere) for the vial recipes and [Detection and Suppression Blocks](./detection-and-suppression) to compare the emitters with the area-wide Genetic Destabilizer block.
