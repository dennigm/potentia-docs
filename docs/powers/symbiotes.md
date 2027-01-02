# Symbiotes: Host Guide

A bonded symbiote can cover your body in armor, heal injuries and shape its tissue into weapons and tools. Each symbiote has its own strengths, weaknesses and ability branches.

## Finding a symbiote

Free symbiotes can emerge from [meteorites](../world/meteorite). Use a [Containment Tube](../world/symbiotes#capture-and-study) to capture one for research or transport.

## Bonding

Right-click a free symbiote with an **empty hand** to bond. You can host one symbiote at a time. You need an empty slot or a **Missing Power** slot among your first three [Special Powers](./). No serum is required.

### Where to check Bond and Biomass

Open **Inventory → Symbiote → Settings**. **Bond** and **Biomass** appear as percentages above your character preview. You can also type `/potentia symbiote` and select **Settings**.

**Bond** measures how closely the symbiote has adapted to you. A stronger bond increases its contribution to your physical attributes and shortens transformation time. Transforming takes **4 seconds at 0% Bond** and **0.75 seconds at 100%** under normal conditions.

Bond grows over time, even while the symbiote is retracted. Staying transformed speeds up bonding and doubles the symbiote's food consumption. Bond progress is specific to each host and symbiote pair. It resumes if the same pair bonds again.

## Transformation

Hold **Symbiosis** in slot **5** and use a mouse button.

| Input | Effect |
| --- | --- |
| Right-click | Cover your body or retract the symbiote. Wait for the transition to finish before switching again. |
| Left-click | Cover or uncover your face. Change mask coverage in **Settings**. |

Retracting the symbiote keeps it attached. Separation releases it into the world.

## Genetic imprinting

The first player to bond can leave an imprint of their first special power if they are a superhuman and the power is eligible for copying. A later host can use that imprint while bonded. Check **Genetic Imprinting** in the [chamber](../world/symbiotes#capture-and-study) to see what the symbiote carries.

## Choosing abilities

**Inventory → Symbiote → Abilities** shows your Skill Points (SP), unlock costs and prerequisites. Spending stamina on symbiote abilities earns SP. All symbiotes share the Base and Universal branches. The remaining branches depend on the symbiote's [archetypes](../world/symbiotes#comparing-specimens).

In **Loadout**, select a slot, then click an unlocked ability to equip it. Slots **1–4** each have two assignments. Use **Normal** while standing and **Crouch** while sneaking. Slot **5** is reserved for **Symbiosis**.

### Ability requirements

You spend SP once to unlock an ability. Each use can require stamina, a minimum **Morphability** score and enough **free biomass**.

**Settings** shows total living biomass, including tissue reserved by active constructs. Dismiss a construct to free that tissue. Check **Biological Attributes** in the [Containment Chamber](../world/symbiotes#capture-and-study) for Morphability and biomass capacity.

## Keeping the symbiote alive

The symbiote uses food to regrow biomass and stamina to heal your injuries. **Bite** restores hunger and biomass. Losing all living biomass kills the symbiote.

| Symptom | Cause and response |
| --- | --- |
| Biomass stops recovering | Keep at least three full hunger icons. Regrowth pauses after fire damage and while sonic disruption is at or above 50%. |
| The symbiote retracts on its own | Sonic disruption forces retraction at 75% and separation at 100%. Move away from the source and let disruption fall. |
| The symbiote breaks away while burning | Continued fire can force separation below 15% living biomass. Extinguish yourself before trying to bond again. |

After separation, [capture the symbiote](../world/symbiotes#capture-and-study) with an empty tube to treat it before it finds another host.

## Capture and study

[Chamber research and feeding](../world/symbiotes#capture-and-study) · [Containment recipes](../world/symbiotes#crafting) · [Genetic Resonance](../world/meteorite#crafting-genetic-resonance)

## Symbiogenesis

::: danger Permanent loss
Confirming `/symbiote symbiogenesis` starts a process that kills the original symbiote and erases its learned abilities on completion. The offspring emerges unbonded.
:::

Reach **100% Bond** and **full biomass** first. Wait for fire and sonic disruption to clear. Run the command and confirm in chat within 30 seconds. Stay clear of fire, lava and sonic attacks for the next 15 seconds and keep biomass full.

## Admin commands

These examples use in-game chat with **operator level 2** or higher. Replace `@s` with a player's name to target someone else.

### Set Bond to 100%

If you have a [free power slot](#bonding) and no active bond, run the commands in order. If you already have a symbiote, run only the second line.

```text
/potentia admin symbiote bond @s
/potentia admin symbiote setbond @s 100
```

Use `bond` to create a new symbiote directly on the host. To choose its archetypes, use `spawn` instead and right-click the creature with an empty hand. Once bonded, `setbond` accepts a whole percentage from **0 to 100**.

### Spawn and manage symbiotes

| Command | Effect |
| --- | --- |
| `/potentia admin symbiote spawn` | Spawn a loose symbiote at your position. |
| `/potentia admin symbiote spawn morpher constructor` | Spawn one symbiote with both archetypes. Separate archetypes with spaces. |
| `/potentia admin symbiote give @s` | Receive a filled [Containment Tube](../world/symbiotes#capture-and-study) for safe transport or research. |
| `/potentia admin symbiote setsp @s 100` | Set your bonded symbiote's available Skill Points to 100. |
| `/potentia admin symbiote refill @s` | Restore the symbiote's health and biomass. |
| `/potentia admin symbiote separate @s` | Detach the symbiote alive at your feet. Have an empty tube ready to catch it. |
| `/potentia admin symbiote list` | List living symbiotes and their UUIDs. |

For a specific specimen, paste its UUID after `/potentia admin symbiote info` to inspect it or `/potentia admin symbiote locate` to find it.

### Call a meteorite

In the **Overworld**, check that the area 32 blocks east of you is clear. This example starts a [meteorite fall](../world/meteorite) immediately, without spending Genetic Points. It targets a column **32 blocks east** of you and guarantees at least one symbiote.

```text
/potentia admin symbiote meteorite ~32 ~ ~
```

Use loaded coordinates and keep players and buildings clear of the impact site. The blast reaches **16 blocks**. The [core release delay](../world/meteorite#at-the-impact-site) still applies.
