# Hacking

Use the hacking panel to change redstone signals, inspect compatible electronics or temporarily disable their functions. N.E.X.U.S also lets you take control of compatible equipment, view through a target's AI and defend your own systems.

## Open the hacking panel

- With [Remote Override Module](./cortex) or [N.E.X.U.S](./operating-systems) installed, hold the implant's ability key, aim at a target and right-click. While holding the N.E.X.U.S ability key, left-click fires its targeted EMP.
- With a functioning [Hacker or Generalist AI](../ai/specializations#hacker), aim at a target and ask the AI to hack it. For example, if your AI is named Jarvis, say `Jarvis, hack...`.

The panel uses your strongest available interface. Range applies when starting access, and the connection limit counts distinct targets.

| Interface | Level | Starting range | Connections | Maximum access |
| --- | ---: | ---: | ---: | ---: |
| Hacker or Generalist AI | 2 | 8 blocks | 2 | 60 seconds |
| Remote Override Module | 3 | 10 blocks | 4 | 180 seconds |
| N.E.X.U.S | 4 | 70 blocks | 8 | 300 seconds |

## Control a block

1. Aim at a supported block and open the panel or select **Scan**. Choose the action you want and set the access duration. The minimum is 15 seconds, in steps of 5 seconds.
2. Select **Connect**. Unprotected blocks connect immediately. Protected targets require [signal matching](#match-a-protected-signal).
3. Select **Apply** to use the connected action. Select **Disconnect** to release it early.

| Action | What it does |
| --- | --- |
| Signal | Sets redstone strength from 0 to 15. Set it to 0 to suppress the signal. |
| Pulse | Applies a redstone signal briefly, then returns the block to its normal redstone behavior. |
| Status | Reads the selected device's current state. |
| Disable | Stops the selected function or device until access is released. The available options depend on the target and your interface. |

For example, you can stop a [Potentia Detector](../research/potentia-detector) from detecting targets or a [Depowerment Emitter](../research/depowerment-emitters) from emitting its field. Closing the block panel leaves active connections running until they expire or access is lost.

## Match a protected signal

Choose an approach before connecting. Adjust **Amplitude** to match the wave's height, **Frequency** to match the spacing between peaks and **Phase** to line up the peaks. Follow the target waveform as it shifts.

A good match builds **Access** and lowers **Detection**. The **Commit** button shows your current chance of getting access. Keep matching to improve that chance before committing. A failed commit or full Detection temporarily locks you out of hacking. AI Security and N.E.X.U.S defenses can also disrupt your equipment with EMP.

## Control a player's equipment

On the target panel, choose installed equipment with the arrows. **Read status** shows its current state in the panel. **Disable** temporarily shuts down equipment that supports that action.

With level 4 access, **Take control** opens the target's equipment controls. Use your configured ability keys and the on-screen ability list for compatible cybernetics and exosuit functions. Equipment still uses the target's ammunition and energy. Biological powers stay with the target.

**View POV** lets you see through a compatible target's AI. Use **Take control** if you want to operate equipment. Press **Escape** to return to your own view. **Disconnect** releases your connections to the selected player.

## Save a redstone sequence

Open **Sequences** with Remote Override or N.E.X.U.S. Add actions from your established block connections and set when each starts and how long it runs. Remote Override supports up to 8 actions per sequence. N.E.X.U.S supports 16.

Save the sequence and select **Run**. Reconnect to the devices before running a saved sequence if its connections have expired. **Stop** ends the sequence's active overrides.

## Defend your equipment

[Security and Generalist AIs](../ai/specializations#security) protect the systems they serve. N.E.X.U.S protects both your cybernetics and exosuit and also gives you manual defense.

Open **Defense** from the hacking panel or use `/nexusDefense`. Select an incoming intrusion and match its signal to slow its progress and raise the attacker's Detection. If the attacker already has access, select the connection and match the signal to build **Purge**. A completed purge removes that connection.
