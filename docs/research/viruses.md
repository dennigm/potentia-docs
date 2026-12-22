# Viruses

Viruses are configurable diseases that can infect living entities. Each strain has its own susceptible hosts, transmission routes, stages, symptoms and treatments.

## Work with a strain

- Design and manufacture a virus in a [Pathogen Synthesizer](./pathogen-synthesizer).
- Collect blood and investigate an unknown strain in a [Blood Analyzer](./blood-analyzer).
- Develop an [Antidote](./antidotes) for the strain, or treat it according to the conditions discovered during analysis.

## Infection and symptoms

An infection begins when an eligible entity is exposed to a virus. Each strain progresses independently through its configured stages. Earlier stages have a duration and the final stage continues until recovery or treatment. Depending on the design, symptoms can affect attributes, status effects, health, stamina, powers or limb regrowth.

An entity can carry up to eight different strains by default. Re-exposure to the same strain does not restart the infection. Infection and immunity progress while the entity is active in the world.

| Transmission route | How it spreads |
| --- | --- |
| Close proximity | An infected entity can expose eligible nearby entities within the configured range. |
| Airborne | An infected entity can transmit the virus through the air within its configured radius. Airborne viruses can also be made into lingering potions. |
| Block | A virus splash potion can contaminate a directly hit block. The source exposes nearby eligible entities until it expires or the block is removed. |
| Fluid | A virus splash potion can contaminate fluid. Exposure requires contact with the connected fluid within the configured radius. |

Transmission depends on the selected route's chance, interval and conditions. Proximity and airborne transmission from infected entities additionally depend on the active stage's infectiousness and require a clear path to the recipient.

## Apply a dose

Viruses and antidotes are produced in filled vials. Combine a filled vial with the appropriate empty carrier in a crafting grid. The recipe returns an empty vial.

| Carrier | How to administer a virus |
| --- | --- |
| Empty Syringe | [Inject a living target or yourself](../serums/#fill-and-use-a-syringe). |
| Splash Water Bottle | Throw against a block or fluid to contaminate it, if the strain has that transmission route. |
| Lingering Water Bottle | Throw to create an airborne exposure cloud, if the strain supports airborne transmission. The cloud's radius is limited to three blocks. |

Filled syringes can also be used in compatible [injection arrows](../weapons/special-arrows). Virus and antidote syringes can penetrate armor of any strength. Injecting another player still requires the injection gamerule. A valid syringe is consumed even if susceptibility, immunity or an existing infection prevents its effect.

## Recovery

Natural or treatment-based recovery and a matching antidote grant **one hour of immunity** to that strain while the entity is active. By default, dying removes active infections. The gamerule `potentia:keep_infections_on_death` can preserve them instead.

Certain strains can permanently block regrowth of limbs lost while that symptom is active. Such injuries remain after the virus is cured. A biological replacement or completed [Recuperatio](../serums/recuperatio) treatment can restore regrowth eligibility.
