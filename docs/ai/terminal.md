# AI Terminal

::: info Exported specification
The maximum workspace size and container limit below are proposals in the Trello card, not confirmed implementation limits.
:::

## AI Terminal

A placeable terminal displays the AI as an abstract hologram, player head or full player figure.

Players can configure a centered storage/work area:

- Default: 33 × 17 × 33 blocks.
- Maximum proposal: 129 × 65 × 129 blocks.
- Initial limit proposal: 256 connected containers/workstations.
- Interaction radius: 16 blocks.

Terminal functions do not require an implant. An implant can access them while within interaction range. You can also connect a chip to a terminal with the same identity to have remote access to your terminal from afar.



## Access and Multiple Chips

Chip owners can grant other players access. Shared identity does not automatically share private storage or permissions.

Requests are routed to an accessible implant or terminal that supports the task. Same-identity access points should avoid duplicate responses. Ambiguous choices prompt a short clarification.



## EMP

EMP makes affected implants and terminals unavailable. HUDs and holograms glitch in the AI’s color. Terminal tasks pause and resume safely afterward.

Removing a terminal chip cancels its tasks without deleting materials already in containers or workstations.

See [AI identities](./identity) and [Technician support](./specializations#technician).
