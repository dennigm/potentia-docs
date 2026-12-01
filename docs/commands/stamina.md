# Stamina Commands

## Refill stamina

```text
/potentia admin refill @s
```

This sets current stamina to the player's existing maximum. It requires gamemaster permission.

## Set maximum and current stamina

Use Palladium's operator commands to set a custom value. The two attachments are separate. Set both when you want a new maximum and a full bar.

```text
/palladium data-attachment set entity @s potentia:stamina/max 400
/palladium data-attachment set entity @s potentia:stamina 400
```

Use whole numbers. To inspect either value, use `/palladium data-attachment get entity @s` followed by the attachment ID. Negative current stamina can trigger exhaustion. For normal progression and recovery, see [Stamina](../gameplay/stamina). For world settings, see [Gamerules](../configuration/gamerules#player-progression).
