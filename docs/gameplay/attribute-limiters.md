# Attribute Limiters

Limiters reduce the genetic bonus from selected [attributes](./attributes). Use them if your sprint, jump or flight is stronger than you want for ordinary movement.

## Set a limiter

Run `/potentia attributeLimiter <attribute> <amount>` while you have the Attributes power. The amount is a whole number from 0 to 100. It subtracts points from the raw trait used to calculate the bonus, down to a minimum of zero. Your stored genetics and development stay unchanged.

| Attribute | Command name |
| --- | --- |
| Strength | `strength` |
| Speed | `speed` |
| Jump Boost | `jump_boost` |
| Agility | `agility` |
| Flight | `flight` |

For example, `/potentia attributeLimiter speed 30` makes a raw Speed of 75 contribute as if it were 45. Set the amount to 0 to restore the full genetic bonus.

The legacy command `/Potentia.attributeLimiter` still accepts the same five attributes. The current command has no `step_height` option.
