# AI — Trello Reference

Original exported description, with whitespace cleaned and links to migrated subjects redirected internally.

# AI System

A customizable, offline AI assistant that helps players manage resources, carry out production tasks and access specialized information.

## Creating an AI

Create an AI identity in a configuration machine. Choose its name, color, personality, hologram appearance and specialization. These choices are permanent.

The original identity core item has no owner and can produce multiple linked chips. Each chip belongs to the player who creates it. Destroying the original core prevents further chip production, but existing chips continue working.

## AI Types

- **Utility:** Counts inventory and accessible storage contents, locates items and calculates missing materials or possible production quantities.
- **Technician:** Performs crafting, smelting and supported processing, including production chains with intermediate steps.
- **Tactical:** Tracks nearby enemies and provides colored target markers.
- **Explorer:** Locates structures and biomes within 500 blocks and displays one active waypoint.
- **Generalist:** Combines the specializations at a higher crafting cost.

## Cybernetic Implant

A dedicated AI slot costs 10 stability points for every AI type.

The implant provides a holographic HUD in the AI’s color. Information depends on specialization. Material lists and production progress appear in a small, readable, translucent side panel.

Technician implants can craft using the player’s inventory. Recipes requiring a crafting table need one nearby.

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
