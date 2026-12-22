# Avian Physiology

The body grows feathered wings and can guide detached feathers independently. Lost feathers grow back.

An Avian Physiology DNA segment is also used to craft the [Falcon EXO-7 Neural Implant](../cybernetics/operating-systems/falcon-exo7-neural-implant).

## Feather reserve and flight

Buy **Feather Wings** for **15 XP levels**. Players start with zero attached feathers and regenerate one missing feather every **24 seconds** while online and free of Genetic Destabilizer, up to **200**. A live detached feather still counts toward the total. Being on fire burns **10 attached feathers per second**.

Double-tap jump to start wing flight with at least **80 attached feathers**. At 80, you have **10%** of the purchased tier's full wing speed. That rises steadily to **100%** at 200. If you fall below 80, recover feathers and double-tap jump again. Flight consumes neither stamina nor feathers.

Feather Wings starts at **Flight 40**. Each upgrade requires the previous one.

| Upgrade | Cost |
| --- | ---: |
| Flight 50 | 10 Skillpoints |
| Flight 60 | 20 Skillpoints |
| Flight 70 | 35 Skillpoints |
| Flight 80 | 50 Skillpoints |
| Flight 90 | 75 Skillpoints |

Flying and hovering earn progress toward Skillpoints until you unlock Feather Manipulation. Using paid techniques also earns progress. The [Adamantium Coated Skeleton](../cybernetics/skeleton#adamantium-coated-skeleton) reduces wing flight speed.

### Set the feather reserve

Operators (permission level 2) can use `/avianPhysiology reserve set <player> <amount>` to set the number of **attached feathers across both wings**. For example, `/avianPhysiology reserve set @s 200` fills your reserve when no feathers are detached. The amount must be between **0 and 200**, and attached plus detached feathers must stay within the **200-feather** limit. Setting the reserve below **80** ends active wing flight.

## Wing Combat

Hold **Wing Combat** to use the techniques below. Both require Feather Wings.

| Technique | Input | Unlock | Cost to use |
| --- | --- | ---: | --- |
| Wing Strike | Hold left-click for the left wing or right-click for the right. You can use both together. | 2 Skillpoints | 8 stamina per strike |
| Wing Guard | Crouch while holding Wing Combat. | 8 Skillpoints | 1 feather per 10 HP blocked |

**Wing Strike** hits targets within **3 blocks** in front of you. A strike deals **1.25× your attack damage** with full wings, scaled by the fraction of feathers attached. Each wing can strike once every **0.5 seconds**.

**Wing Guard** blocks shield-blockable damage from any direction. It measures the incoming hit before armor and carries partial feather wear between hits. If the reserve runs out, the remaining damage goes through your normal defenses. Guard ends wing flight, disables sprint and slows walking to **40%** of normal.

## Feather Manipulation

Spend **3 Genetic Points** after buying both Wing Combat techniques and all five Flight upgrades. With the **Feather Manipulation** ability held, scroll to switch between **Shot**, **Autonomous Attack**, **Lift** and **Surveillance** as you unlock them. **Blade**, **Storm** and **Recall** have separate ability keys.

| Technique | Unlock | Stamina and feathers |
| --- | --- | --- |
| Feather Blade | 5 Skillpoints | 15 stamina and 10 feathers per blade |
| Feather Shot | 10 Skillpoints | 15 stamina and 3 feathers per salvo |
| Autonomous Attack | 60 Skillpoints and Feather Shot | 25 stamina and 5 feathers per group |
| Lift | 50 Skillpoints | 20–50 stamina and 10–40 feathers per target |
| Surveillance | 65 Skillpoints | 10 stamina and 1 feather per point |
| Feather Storm | 110 Skillpoints and the other five purchases above | 20 stamina per second. Uses all attached feathers on activation. |
| Recall Feathers | Available with Feather Manipulation | Free |

### Feather Blade

Hold **Feather Blade** and left- or right-click to form a blade in the corresponding empty hand. It gives **+5 attack damage** and has **2.0 attack speed**. You can hand it to another player. The original owner can crouch and right-click while holding it to reattach its feathers. An expired blade becomes a Dead Feather.

### Feather Shot

In **Shot** mode, hold left- or right-click to fire from the corresponding wing. Each salvo sends three feathers in a spread. Each deals **8 HP** before defenses and embeds on impact. Each wing can fire once every **5 ticks**.

### Autonomous Attack

In **Autonomous Attack** mode, left-click a visible living target within **64 blocks** to assign a group. The group attacks only that target and keeps working after you release the ability. A full five-feather pass deals **8 HP** before defenses, with **0.5 seconds** between rounds. You can maintain up to **eight** groups. Right-click the assigned target to recall its group.

### Lift

In **Lift** mode, left-click a living target to lift or select it. Right-click to switch between following your aim and holding a fixed position. Crouch and scroll to adjust the hold distance in **2-block** steps, from **2 to 32 blocks**. Crouch and left-click to release the selected target.

| Target size | Feathers | Stamina |
| --- | ---: | ---: |
| Small, up to 1.2 blocks tall and 0.8 blocks wide | 10 | 20 |
| Medium | 20 | 35 |
| Large, over 2.5 blocks tall or 1.4 blocks wide | 40 | 50 |

Lift charges once per target. Players can struggle by crouching, and mobs fighting you can also struggle. Targets with enough unarmed strength can break free and destroy some of the holding feathers.

### Surveillance

In **Surveillance** mode, left-click a block within **64 blocks** to send a feather to it. You can place up to **eight** points. An embedded feather detects living targets within **16 blocks**. Right-click for a private report. Detected entities already visible to your client can be outlined through walls. A point needs its area loaded to report targets.

### Feather Storm

Hold **Feather Storm** to detach all currently attached feathers and orbit them around you. The storm strikes living targets within **8 blocks**, dealing **8 HP** before defenses at most once per target every **0.5 seconds**. A damaging or shield-blocked hit consumes a feather. Terrain stops hits. Allies can be hit.

Release the ability to return surviving feathers. Storm ends wing flight by emptying the attached reserve. Feathers already assigned to another technique keep their orders.

### Recall and feather loss

Aim at a detached feather, surveillance point or affected target and press **Recall Feathers**. Crouch while pressing it to recall all available groups. Returning feathers normally have to reach your wings and can be blocked by terrain. Feather Blades use their separate hand control to reattach.

Detached feathers generally expire after **5 minutes** of game time. Feathers that are destroyed or expire must regenerate.
