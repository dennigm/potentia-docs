# Aquatic Physiology

Potentia reshapes the body for life underwater, altering how it breathes, moves and senses its surroundings.

## Underwater abilities

Swim to earn progress toward skill points. The abilities below activate automatically when their conditions are met and have no stamina cost.

| Ability | What it does | Skill points | Prerequisite |
| --- | --- | ---: | --- |
| Aquatic Adaptation | Increases melee damage, armor, armor toughness and mining speed in water. Also restores health over time while in water. | 1 | — |
| Increased Swim Speed I | Increases regular and sprint swimming speed. | 20 | — |
| Water Breathing | Lets you breathe underwater. | 35 | — |
| Increased Swim Speed II | Further increases sprint swimming speed. | 55 | Increased Swim Speed I |
| Underwater Vision | Improves visibility underwater. | 75 | — |
| Increased Swim Speed III | Further increases sprint swimming speed. | 100 | Increased Swim Speed II |
| King of the Seven Seas | Highlights nearby entities while you are in water and increases your melee damage. | 154 | — |

## Aquatic Command

Unlock Aquatic Command for **20 skill points**. It can be purchased independently of Aquatic Adaptation. Orders cost **no stamina**.

Hold the **Aquatic Command** ability key to use these controls.

| Input | Action |
| --- | --- |
| Right-click an animal | Take control and select it. Right-click a selected animal again to deselect it while keeping control. |
| Crouch + right-click | Select your controlled animals within range. |
| Scroll | Cycle through Follow, Stay, Attack, Stop Attack and Release. |
| Left-click | Give the current order to selected animals in range. For Attack, aim at the target first. |
| Crouch + left-click in Release mode | Release all your animals, including those out of range or in unloaded chunks. |

| Order | Effect |
| --- | --- |
| Follow | The animal swims toward you and stays nearby. |
| Stay | The animal stays near the spot where it received the order. |
| Attack | The animal attacks the target you aimed at. Guardians use their beams, and fish can bite while controlled. |
| Stop Attack | Ends the current attack and returns the animal to its previous Follow or Stay order. |
| Release | Ends your control over the animal. |

The command range is **70 blocks**, and you can control up to **16 animals** at once. Eligible animals include fish, dolphins, Guardians and Elder Guardians. Undead mobs such as Drowned and Zombie Nautiluses are excluded. Animals already owned by another player are protected. Controlled animals near an attacker can defend you when you take damage.

## Aquatic Call

Unlock Aquatic Call for **40 skill points** after Aquatic Command. Run the command in chat without holding the ability key. It costs **no stamina**.

```text
/aquaticPhysiology call <entity_type> <amount>
```

For example, `/aquaticPhysiology call minecraft:salmon 4` calls up to four salmon. Press **Tab** to see eligible entity types.

Call searches loaded chunks within **300 blocks** for the nearest eligible animals of that type and gives them the Follow order. They swim to you if they can find a route. The same **16-animal limit** applies across both abilities. You can use Call to recall animals you already control.
