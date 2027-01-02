# Micro Repeaters

Micro Repeaters let you call [Mark XLII](./mark-xlii) to yourself in pieces or lend it to someone else. Each chip controls one suit.

## Link a suit

1. Use **Armor → Donning** to step out. Wait for the complete suit to close and stand idle.
2. Hold the chip and right-click the suit. If owner lock is active, only the AI owner can link it. A new link replaces the old one for that suit.
3. Install the linked chip in a [Motor Chip slot](../cybernetics/chips) at a [Cybernetic Station](../cybernetics/station). It costs **5 stability points**.

The first working link is selected automatically. Use `/microRepeaters list` to see your links and `/microRepeaters select 2` to select chip 2. You can also use a unique suit name instead of the number.

### Crafting

Craft one chip in a crafting table.

| | | |
| --- | --- | --- |
| Circuit Board | High-Tech Electronics | Circuit Board |
| Precision Mechanisms | Advanced Neural Processor | Precision Mechanisms |
| High-Tech Electronics | Memory Module | Advanced Power Regulator |

## Recall or store the whole suit

Hold **Suit Control** and scroll to **Personal Deployment**. Click once while holding the control. The order continues after you let go.

| Input | Result |
| --- | --- |
| Left-click | Call available parts to you. The faceplate waits for the helmet. |
| Right-click | Drop the pieces you are wearing on the ground. |
| Sneak + left-click | Reassemble a freestanding suit. Leave clear, solid ground in front of you. |
| Sneak + right-click | Send available parts into storage. They need open sky to leave. |

## Call a single part

For example, hold **Arm Control**, scroll to **Lower Arm** and hold right-click to call your right gauntlet. Keep both inputs held until it touches you. Releasing early drops it. Repeat the input on a fitted part to detach it.

| Control | Left-click | Right-click |
| --- | --- | --- |
| Arm Control | Left arm | Right arm |
| Leg Control | Left leg | Right leg |
| Torso Control | Back | Chest |
| Helmet Control | Helmet | Faceplate |

Scroll while holding **Arm Control** or **Leg Control** to select the upper or lower part. Call the helmet before the faceplate. A faceplate arriving without a helmet bounces off and deals **4 HP** of damage.

## Lend armor to another player

Hold **Suit Control** and scroll to **Remote Deployment**. Aim at a visible player or [Human](../world/humans) within **100 blocks**. The recipient needs no implant or AI chip.

| Input | Result |
| --- | --- |
| Left-click | Send available pieces to the target. |
| Right-click | Drop the borrowed pieces at the recipient's feet. |
| Sneak + left-click | Recall the borrowed pieces to yourself. |
| Sneak + right-click | Send the pieces into storage. |

The recipient cannot remove borrowed parts through their inventory. Lending the armor preserves AI ownership.

## If a part fails to arrive

- **Occupied slot:** Remove other armor from that slot and recall the part again.
- **Blocked path:** Move into the open. A hit or a well-timed block can knock a flying part down. Wait 3 seconds after interception before retrying.
- **Unavailable:** Return to the same dimension and move closer to the piece. A destroyed component needs a replacement.
- **No response:** Check the selected chip with `/microRepeaters list` and make sure the implant is operational.
