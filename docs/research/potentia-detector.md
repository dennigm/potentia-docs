# Potentia Detector

The Potentia Detector outputs a continuous redstone signal while a powered player or mob is directly in front of its lens.

## Placement and output

1. Place the detector with its lens facing the block you want to monitor. The lens faces you when placed, and the block can also face up or down.
2. Connect redstone dust or a repeater to any face. The detector checks only the one block in front of the lens, including entities whose hitbox extends into that space.
3. When a qualifying entity enters, the lens turns **red** and the detector outputs signal strength **15** on all faces. When the last qualifying entity leaves, the lens turns **blue** and the output drops to **0**.

It checks every **5 game ticks** (a quarter of a second at 20 ticks per second). The signal stays on as long as a qualifying entity is in range. For example, face the lens into a doorway and wire the rear face to a redstone lamp.

## What it detects

- Living players and mobs with active [Potentia attributes](../gameplay/attributes), even if their trait values are zero or they have no special power.
- A target under [Genetic Destabilizer](./genetic-destabilizers) still triggers it while it retains its Potentia attributes. Suppressing a target's abilities alone does not hide it.
- Ordinary mobs, players with dormant genetics, and characters using only cybernetics or an exosuit pass through without triggering it.

Use a [Genetic Analyzer](./equipment#handheld-tools) if you need to identify the target's actual traits or powers.

## Crafting

Use a crafting table to make one detector. The recipe has no research unlock.

| Left | Center | Right |
| --- | --- | --- |
| Iron Ingot | Redstone Dust | Iron Ingot |
| Advanced Electronics | Genetic Analyzer | Advanced Electronics |
| Iron Ingot | Mechanical Frame | Iron Ingot |

Use a pickaxe to recover the block. In Creative, find it under **Utility**.

See [Detection and Suppression Blocks](./detection-and-suppression) for the Genetic Destabilizer and EMP generators.
