# Genetic Points Commands

Use these commands as an operator. Replace `@s` with a player name to edit someone else's balance.

```text
/palladium data-attachment get entity @s potentia:genetic/points
/palladium data-attachment set entity @s potentia:genetic/points 10
/palladium data-attachment add entity @s potentia:genetic/points 5
```

`set` replaces the balance with 10. `add` increases the existing balance by 5. Use a whole number. The starting balance for new players is set separately by [`potentia:genetic_points_start`](../configuration/gamerules#player-progression).

See [Genetic Points](../gameplay/genetic-points) for how to earn and spend them in survival.
