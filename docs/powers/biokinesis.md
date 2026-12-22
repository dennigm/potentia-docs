# Biokinesis

Biokinesis reshapes living tissue by controlling the biological processes that govern its form.

## Use the power

Hold **Absorption/Infusement**, then hold left-click for Bio-Absorbtion or right-click for Blood Infusement. Both actions need their own unlock. Claws and Tendrils can also infuse your blood through attacks. Hold **Modification**, scroll to open its wheel and left-click to select a modification. Right-click to apply or retract it. Blood Vision helps you track infused targets.

## Abilities and unlocks

| Ability | What it does | Stamina | Cost | Prerequisite |
| --- | --- | --- | --- | --- |
| Blood Infusement | Put your blood into a target. Later Biokinesis abilities can affect targets that carry enough of your blood. | 10 every 8 ticks with the hand input; 30 per tendril activation | 10 skill points | Bio-Absorbtion |
| Bio-Absorbtion | Absorb organic matter through the Absorption/Infusement control. | 20 every 11 ticks while active | 20 XP levels | Modification |
| Black Blood-Brambles | Create brambles from your hand to damage targets in their path. | 17 every 11 ticks while active | 45 skill points | Sever |
| Sever | Send out a cutting attack that can hit targets in its path. | 35 from your hand; 20 with Tendrils | 30 skill points | Bio-Absorbtion |
| Claws | Grow claws that unlock infusion and claw attacks. | — | 5 skill points | Modification; Biological left lower arm; Biological right lower arm |
| Claw Slash | Slash quickly with your claws and infuse your blood into the target. | 25 per use | 15 skill points | Claws |
| Tendrils | Grow weaponized tendrils and unlock actions that use them. | — | 50 skill points | Modification |
| Tendril Slashes | Strike quickly with your tendrils and infuse your blood into the target. | 15 every 11 ticks while active | Automatic | Tendrils |
| Absolute Carnage | Slice any target nearby with unmatched speed. | 40 every 11 ticks while active | 100 skill points | Death Roll |
| Death Roll | Use your tendrils to propel yourself forward into an attack. | 80 per use | 50 skill points | Tendril Slashes |
| Fangs | Grow a close-range defensive form that reacts when targets touch you. | — | 60 skill points | Modification |
| Fang Vortex | Open all your fangs and produce a vacuum stron enough to attract targets. | 25 every 11 ticks while active | 40 skill points | Fangs |
| Eyes | Enable the eye modification used by Blood Vision. | — | 20 skill points | Modification |
| Blood Vision | Track targets carrying your infused blood. | 30 per use | 30 skill points | Eyes |
| Perfect Cellular Control | Open the advanced Cell Manipulation branch. |  | 4 Genetic Points | Shapeshift |
| Cell Manipulation | Select a manipulation mode and apply its effect to an eligible target. | 3 every 10 ticks while active | 100 skill points | Perfect Cellular Control |
| Modification | Choose and activate body forms such as claws, tendrils, fangs and eyes. | — | 5 XP levels | — |
| Shapeshift | Change into an available appearance through the Biokinesis form controls. |  | 50 skill points | Black Blood-Brambles |

## Regrow limbs through absorption

Bio-Absorbtion can regrow a missing biological arm or leg segment. Each segment requires **20 HP of actual health damage** caused by absorption. Once enough health has been absorbed, the segment forms over one second.

By default, legs regrow before arms. Use `/biokinesis regrowthPriority auto` or specify a segment, for example `/biokinesis regrowthPriority arm_upper_right`. Press Tab for the available segment names. A lower segment requires its upper segment, and segments blocked by disease cannot regrow through absorption.

## Controls

| Ability | Input | When available |
| --- | --- | --- |
| Absorption/Infusement | Hold ability key | (Bio-Absorbtion or Blood Infusement); Not (Crouch and Tendrils modification and Blood Infusement) |
| Sever/Brambles | Hold ability key | (Black Blood-Brambles or Sever) |
| Tendrils | Hold ability key | Tendrils modification; Tendrils active |
| Blood Vision | Hold ability key | Eyes modification; Eyes active |
| Modification | Hold ability key | — |
| Cell Manipulation Mode | Crouch, hold its ability key, scroll and left-click a mode in the wheel | Cell Manipulation unlocked |
| Cell Manipulation | Hold ability key | Stand upright; 3 current stamina or more |
| Blood Infusement | Hold ability key | Tendrils modification; Crouch |
| Claw Slash | Press ability key | Claws active |
| Fang Vortex | Hold ability key | Fangs modification; Fangs active |
| Bio-Absorbtion | Hold left-click with Absorption/Infusement active | Biological right lower arm |
| Blood Infusement | Hold right-click with Absorption/Infusement active | Not (Genetic Destabilizer or Tendrils modification) |
| Black Blood-Brambles | Hold right-click with Sever/Brambles active | Biological right lower arm |
| Absolute Carnage | Hold right-click with Tendrils active | Tendrils modification; Tendrils active; Stand upright |
| Death Roll | Right-click with Tendrils active | Tendrils modification; Tendrils active; Crouch |
| Extend claws | Right-click with Modification active | Claws |
| Retract claws | Right-click with Modification active | Claws active; Claws |
| Extend tendrils | Right-click with Modification active | Tendrils modification; Tendrils |
| Retract tendrils | Right-click with Modification active | Tendrils modification; Tendrils active; Tendrils |
| Grow fangs | Right-click with Modification active | Fangs modification; Fangs |
| Retract fangs | Right-click with Modification active | Fangs modification; Fangs active; Fangs |
| Activate eyes | Right-click with Modification active | Eyes modification; Eyes |
| Deactivate eyes | Right-click with Modification active | Eyes modification; Eyes active; Eyes |
| Choose modification | Hold Modification, scroll and left-click Claws, Tendrils, Fangs or Eyes in the wheel | Corresponding modification unlocked |
| Sever | Left-click with Sever/Brambles active | Tendrils modification **or** Not (Tendrils modification); Biological right lower arm |
| Tendril Slashes | Hold left-click with Tendrils active | Tendrils modification; Tendrils active |
