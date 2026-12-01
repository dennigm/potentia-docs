# Octobrachial Control System

Install this Operating System in the spine slot to deploy four mechanical claws. Each claw can attack, grab or handle objects. The claws can also plant themselves on nearby surfaces to support movement.

| Requirement | Value |
| --- | --- |
| Slot | Spine / Operating System |
| Stability cost | 40% |
| Ability costs | No stamina or skillpoint purchases |
| Targeting range | Up to 16 blocks for individual claw actions. The claw still has to physically reach the target. |

## Deploy and select a mode

1. Hold **Octobrachial Control** in **Toggle** mode and **right-click** to deploy or retract the claws.
2. When deployed, hold **Upper Left Claw**, **Upper Right Claw**, **Lower Left Claw** or **Lower Right Claw** to control that claw.
3. While holding a claw key, **scroll up** with both mouse buttons released to cycle **Base**, **Precision**, **Blade Spin** and **Pin**. Each claw remembers its own mode.

The last claw key you press takes mouse focus. Switching a claw's mode releases anything it was holding. Retracting the system releases all held targets and ends supported movement.

## Base

| Input while holding the claw key | Effect |
| --- | --- |
| Left-click with an empty claw | Strikes the first entity or solid surface it reaches. An entity takes **15 HP** before defenses. A direct hit on terrain can break nearby blocks in front of the impact, up to hardness 20, when [Destruction](../../gameplay/destruction) permits it. The strike cooldown is **12 ticks** per claw. |
| Right-click with an empty claw | Grabs one living target or a group of eligible blocks within **3 blocks** of the block you aimed at. The claw keeps its grip when you release the ability key. |
| Tap left-click while holding cargo | Throws it in the direction you are looking. Thrown block groups can shatter on impact. |
| Hold left-click for at least 6 ticks while gripping | Crushes a living target for **4 HP every 10 ticks** before defenses. Releasing left-click stops crushing and keeps the grip. |
| Right-click while gripping | Releases the target or drops the blocks in place. |

A grabbed target loses normal movement, camera and item control and can still use abilities. A target with unarmed strength equal to the claw's **15** grip strength can escape by holding crouch for **2.5 seconds**. Stronger targets can escape sooner. Up to three living targets can be held at once.

## Precision

| Target or cargo | Left-click | Right-click |
| --- | --- | --- |
| Aimed block, empty claw | Lift one eligible block of hardness 20 or less. | Interact with the block, for example to open a reachable barrel. |
| Block held | Place it against the aimed face. A blocked destination leaves it held. | Drop it. |
| Ground item, empty claw | — | Pick up the item stack. |
| Item stack held | Transfer it into your inventory. Any space-limited remainder stays held. | Drop it. |

Supported containers keep their contents when moved. Precision claws can carry items and interact with blocks. They cannot wield the stored items as tools or weapons.

## Blade Spin

Hold the claw ability key to aim it. **Hold right-click** to spin the blades and **hold left-click** to extend the claw. Releasing left-click retracts its reach. Releasing right-click slows the blades and leaves the claw aimed until you release its ability key.

The blades cut on contact and can break eligible blocks up to hardness **40**. Harder or protected blocks can stop the claw. Each contacting claw deals **11 HP every 10 ticks** before defenses, capped at **22 HP per target per 10 ticks** across all claws. Deployed claws can physically intercept projectiles. Spin covers a larger area around the claw.

## Pin

Hold the claw key in **Pin** mode and **right-click** a living target. The claw needs a reachable wall, floor or ceiling within **4 blocks behind the target** along the strike. On contact it deals **10 HP** before defenses and pins the target in place. The pin deals no further damage on its own.

Right-click again to release. The pin also ends if its support disappears or the claw loses reach. A target with equal unarmed strength can escape by holding crouch for **3.5 seconds**. As with Base Grab, the target can still use abilities.

## Combat

Hold **Octobrachial Control** and scroll up to switch from **Toggle** to **Combat**.

| Input | Effect |
| --- | --- |
| Hold right-click | Places two claws in front of you. They intercept projectiles and melee attacks that physically reach the guard. Rear attacks and area effects can still hit you. |
| Left-click | Sweeps two claws around you within **8 blocks**, dealing **15 HP** once per target and knocking targets away. The sweep has a **20-tick cooldown** and leaves blocks intact. |

Combat uses free claws first. If it needs a busy claw, that claw drops its held target or cargo.

## Supported movement and EMP

With the claws deployed and at least two free, **double-tap jump** to start supported movement. Use movement keys along reachable ground, walls or ceilings. Press **jump** while supported to launch away and **crouch** to exit. Deployed claws can catch a fall when reachable support exists. Holding crouch disables the automatic catch. Fall recovery can release cargo or interrupt an active technique to free support claws.

[EMP I–II](../../gameplay/status-effects#electromagnetic-pulse-emp) blocks commands and attacks while retaining established support and grips. **EMP III or higher** retracts the claws, drops held contents and ends support.

## Crafting

Craft the implant with **2 Servo Motors**, **2 Mechanical Frames**, **2 SERA Alloy**, **1 Advanced Neural Processor**, **1 High-Tech Electronics** and **1 DNA segment containing [Tetrabrachial Physiology](../../powers/tetrabrachial-physiology)**.
