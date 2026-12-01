# Addon Support

Use a Palladium addonpack to add a special power, weakness, implant or other content to Potentia. The registry entry tells Potentia how to use the content. The Palladium power file defines what its abilities do.

## Register an entry

1. Start with a working Palladium addonpack and choose a lowercase namespace unique to your addon. `potentia` and `minecraft` are reserved.
2. Put one registry entry in each file under `addon/<namespace>/potentia_registry/<registry>/<name>.json`.
3. Give the file an `entry` object. Its `id` must be in your namespace. For the registries listed below, add a `local_id` next to `entry`.
4. Install matching addon content on the server and clients, then restart them. `/reload` does not rebuild these registries.

| Resource | Location relative to the addonpack root |
| --- | --- |
| Potentia registry entry | `addon/<namespace>/potentia_registry/<registry>/<name>.json` |
| Palladium power | `data/<namespace>/palladium/power/<path>.json` |
| Palladium item or data attachment | `addon/<namespace>/item/` or `addon/<namespace>/data_attachment/` |
| Recipes, textures, models and translations | The usual Minecraft `data/` and `assets/` directories |

In a Java mod, place these directories under `src/main/resources/` and declare Potentia and Palladium as dependencies. For field examples, look inside the Potentia JAR under `data/potentia/registry/`. Use the individual entries as field references and put one `entry` object in each addon file.

### IDs and saved worlds

Use a whole-number `local_id` from **1 to 999** for `special_powers`, `weaknesses`, `genetic_defects`, `cybernetics` and `implants`. Choose a different number for each entry within the same registry and namespace. For example, one addon can use `1` for its first power and `1` for its first weakness. Potentia derives internal IDs from the namespace and local number, including the `score` for cybernetics and the `selection` for injectable implants. Keep your namespaced IDs and local numbers stable after release because saved entities can reference them.

For the other registries, omit `local_id` and use the namespaced `entry.id` alone. The entry ID must use your namespace. A power reference may point to another installed addon.

## Supported registries

| Content | Registry directories |
| --- | --- |
| Genetics and powers | `special_powers`, `power_categories`, `weaknesses`, `genetic_defects`, `serums` |
| Cybernetics | `cybernetics`, `cybernetic_slots`, `implants`, `cyberpsychosis` |
| Materials and colors | `materials`, `material_entity_sources`, `colors`, `color_targets` |
| Weapons | `weapons`, `bullets`, `ammunition_forms` |
| Other systems | `clairvoyance`, `research_games` |

## Example special power

Create `addon/example_addon/potentia_registry/special_powers/spring_step.json` with this entry.

```json
{
  "local_id": 1,
  "entry": {
    "id": "example_addon:spring_step",
    "name": "Spring Step",
    "power": "example_addon:special_power/spring_step",
    "tag": "example_addon.special_power.spring_step",
    "color": "#48A8BD",
    "power_category": "physiology",
    "randomlyAssignable": false,
    "copyable": false,
    "mob_inheritable": false,
    "dna": { "extractable": false, "integratable": false, "integrationCost": 0 },
    "skillpointsAttachment": "",
    "stats": {},
    "initialValues": {},
    "minimumValues": {}
  }
}
```

Define the matching power in `data/example_addon/palladium/power/special_power/spring_step.json`. This example adds a passive jump-strength bonus.

```json
{
  "name": "Spring Step",
  "icon": "minecraft:rabbit_foot",
  "abilities": {
    "spring_jump": {
      "type": "palladium:attribute_modifier",
      "modifiers": [
        {
          "attribute": "minecraft:jump_strength",
          "amount": 0.25,
          "operation": "add_multiplied_total"
        }
      ],
      "properties": { "hidden_in_gui": true, "hidden_in_bar": true },
      "state": {
        "enabling": {
          "type": "palladium:not",
          "conditions": [
            { "type": "palladium:has_effect", "effect": "potentia:genetic_destabilizer" }
          ]
        }
      }
    }
  }
}
```

| Registry field | What to set |
| --- | --- |
| `power` | The namespaced ID of the Palladium power file, without `.json`. |
| `power_category` | A registered category. The built-in categories are `physiology`, `transformation`, `emission`, `perception` and `manipulation`. |
| `randomlyAssignable` | Whether the power enters Potentia's random assignment pool. Spring Step keeps this off for testing. |
| `copyable`, `mob_inheritable` | Whether [Copy](../powers/copy) can copy the power and whether mobs can inherit it. Give mobs a combat behavior in the power definition if they should use active techniques. |
| `dna` | Controls [DNA extraction and integration](../research/dna-segments). `integrationCost` is the number of Genetic Points charged when integrating this power. |
| `skillpointsAttachment` | Full ID of a registered integer [Skillpoint attachment](../commands/skill-points). Use an empty string for a power with no Skillpoint balance. |
| `stats` | Optional radar ratings from 0 to 100: `power`, `defense`, `range`, `mobility`, `versatility` and `special`. Ability definitions set the actual damage and range. |
| `initialValues`, `minimumValues` | Integer attachment values initialized or raised to a minimum during assignment. Declare any custom attachments separately. |

The effect check is part of the ability. It turns off the jump bonus at any level of [Genetic Destabilizer](../gameplay/status-effects#genetic-destabilizer).

After restarting, give yourself the power in a test world with `/palladium superpower add example_addon:special_power/spring_step @s`. Check your jump before and after applying Genetic Destabilizer. This command tests the Palladium power directly. To test Potentia integration, also exercise the assignment, copying or DNA routes that you enabled.

## Example cybernetic

Create `addon/example_addon/potentia_registry/cybernetics/survey_lens.json`.

```json
{
  "local_id": 1,
  "entry": {
    "id": "example_addon:survey_lens",
    "name": "Survey Lens",
    "color": "#48A8BD",
    "item": "example_addon:survey_lens",
    "superpower": "example_addon:cybernetics/survey_lens",
    "slots": ["optical_left", "optical_right"],
    "type": "Generic",
    "subtype": "Ocular Implant",
    "stability": 5,
    "description": "A mount for an optical ability."
  }
}
```

Register the item and the referenced Palladium power separately. The registry allows the item in either [ocular slot](../cybernetics/ocular) at a cost of **5% stability**. Check that the [Cybernetic Station](../cybernetics/station) accepts it in both slots, rejects it in an unrelated slot and removes the granted power when the last copy is uninstalled. Station-installed equipment goes in `cybernetics`. The `implants` registry is for [injected chips](../research/genetic-destabilizers).

## Weaknesses and genetic defects

Both registries require `local_id` and an `entry` with `id`, `name`, `color` and a `power` reference. In `weaknesses`, `geneticPoints` sets the reward for gaining the weakness. Give variants the same optional `group` to prevent a player from acquiring more than one of them. The referenced power defines the actual triggers and penalties.

## Test and troubleshoot

Start with a test world. Install the same addon content and dependencies on the client and server. Restart both after registry edits. Check the startup log for `Registered … Potentia addon definitions`, then test the relevant gameplay path and verify the result after restarting the world.

| Symptom | What to check |
| --- | --- |
| Startup reports an invalid definition | Open the file named in the log. Check the directory, JSON syntax, `entry` wrapper and the namespace in `entry.id`. |
| An ID is rejected as a duplicate | Check for repeated namespaced IDs or local numbers within that registry. Internal IDs can also collide across addons. Investigate collisions before changing IDs used in existing worlds. |
| A category or slot is unknown | Check the exact registered ID. For example, the ocular slots are `optical_left` and `optical_right`. |
| The entry loads but its ability never appears | Check that `power` or `superpower` matches the Palladium resource path and that every addon it uses is installed. Then check the ability's conditions and the route that grants it. |
| A registry edit has no effect | Confirm the files are under `addon/` and fully restart. `/reload` does not re-register them. |
