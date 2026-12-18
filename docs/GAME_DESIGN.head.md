# Game design

**Pitch:** a night-highway arcade racer where the road is always readable and every crash is the player's decision. Short levels (about 40 seconds at level 1 up to about 2 minutes at level 100), instant restart, steady speed ramp.

## Core loop
Steer between lanes, hold nitro for speed, collect coin lines, and finish the distance before the car's health runs out.

## Rules
- Health starts at 100. A crash removes the level's damage value, cuts speed by 55% and gives 1.4 s of protection.
- Nitro refills slowly, by coins (+3) and by close passes (+5).
- Stars: 1 finish, +1 health 50 or more at the end, +1 coin goal reached. 100 levels = 300 stars.
- Levels unlock in order.

## Worlds
| World | Levels | Mood |
|---|---|---|
| Sunrise Highway | 1-10 | Warm, easy start |
| Desert Run | 11-20 | Open, bright |
| Coastal Dusk | 21-30 | Sunset palms |
| Pine Mountain | 31-40 | Cool, 4 lanes |
| Snow Pass | 41-50 | Pale, slow music |
| Neon Night | 51-60 | Night, neon posts |
| Canyon Rush | 61-70 | Red rock |
| Rain City | 71-80 | 5 lanes, night |
| Volcano Pass | 81-90 | Dark, fast |
| Apex Circuit | 91-100 | Final, 138 BPM |

Every 10th level is a boss level called Gauntlet: 15% longer, denser traffic, more double rows.
