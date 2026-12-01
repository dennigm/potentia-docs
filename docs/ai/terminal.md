# AI Terminal

An AI Terminal gives an assistant access to storage and workstations in your base. You can use a nearby terminal without an implant.

## Set up a terminal

1. Place the terminal and insert a bound [AI Chip](./identity).
2. Set the width, height and depth, then select **Apply area**. The preview outlines the workspace around the terminal.
3. Keep the storage and supported workstations you want to use within that area. Address the assistant by name in chat.

| Setting | Limit |
| --- | --- |
| Default workspace | 33 × 17 × 33 blocks |
| Maximum workspace | 129 × 65 × 129 blocks |
| Mapped positions | Up to 256 storage or workstation positions in loaded chunks |
| Local contact | Within 16 blocks in the same dimension |

Workspace dimensions must be odd. If the map is incomplete, inventory counts only include storage the terminal has mapped.

## Access and remote use

The chip owner can use **Access** to grant or revoke access for other players. Players with access can use the terminal. The chip owner controls workspace settings, chip removal and access grants.

Use **Link implant** to connect a compatible [AI implant](./implant) with the same bound identity for remote access. A shared AI identity alone does not grant access to someone else's storage.

## Production

[Technician and Generalist assistants](./specializations#technician) can use supported workstations in the mapped area. EMP can interrupt access and pause jobs. Removing the terminal chip cancels its jobs. Materials already in storage and workstations remain there.
