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

## All 100 levels

| Level | World | Lanes | Top speed (km/h) | Length (m) | Traffic gap (m) | Double rows | Damage | Coin goal | Boss |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Sunrise Highway | 3 | 145 | 1470 | 39.7 | 5% | 25 | 47 |  |
| 2 | Sunrise Highway | 3 | 147 | 1540 | 39.5 | 6% | 25 | 49 |  |
| 3 | Sunrise Highway | 3 | 148 | 1610 | 39.2 | 6% | 25 | 51 |  |
| 4 | Sunrise Highway | 3 | 149 | 1680 | 39.0 | 7% | 25 | 54 |  |
| 5 | Sunrise Highway | 3 | 151 | 1750 | 38.7 | 7% | 25 | 56 |  |
| 6 | Sunrise Highway | 3 | 152 | 1820 | 38.4 | 8% | 25 | 58 |  |
| 7 | Sunrise Highway | 3 | 154 | 1890 | 38.2 | 8% | 25 | 60 |  |
| 8 | Sunrise Highway | 3 | 155 | 1960 | 37.9 | 9% | 25 | 63 |  |
| 9 | Sunrise Highway | 3 | 156 | 2030 | 37.7 | 9% | 25 | 65 |  |
| 10 | Sunrise Highway | 3 | 158 | 2415 | 31.8 | 20% | 27 | 77 | Yes |
| 11 | Desert Run | 3 | 159 | 2170 | 37.1 | 10% | 27 | 69 |  |
| 12 | Desert Run | 3 | 160 | 2240 | 36.9 | 10% | 27 | 72 |  |
| 13 | Desert Run | 3 | 162 | 2310 | 36.6 | 11% | 27 | 74 |  |
| 14 | Desert Run | 3 | 163 | 2380 | 36.4 | 11% | 27 | 76 |  |
| 15 | Desert Run | 3 | 165 | 2450 | 36.1 | 12% | 27 | 78 |  |
| 16 | Desert Run | 3 | 166 | 2520 | 35.8 | 12% | 27 | 81 |  |
| 17 | Desert Run | 3 | 167 | 2590 | 35.6 | 13% | 27 | 83 |  |
| 18 | Desert Run | 3 | 169 | 2660 | 35.3 | 13% | 27 | 85 |  |
| 19 | Desert Run | 3 | 170 | 2730 | 35.1 | 14% | 27 | 87 |  |
| 20 | Desert Run | 3 | 171 | 3220 | 29.6 | 24% | 29 | 103 | Yes |
| 21 | Coastal Dusk | 3 | 173 | 2870 | 34.5 | 14% | 29 | 92 |  |
| 22 | Coastal Dusk | 3 | 174 | 2940 | 34.3 | 15% | 29 | 94 |  |
| 23 | Coastal Dusk | 3 | 175 | 3010 | 34.0 | 15% | 29 | 96 |  |
| 24 | Coastal Dusk | 3 | 177 | 3080 | 33.8 | 16% | 29 | 99 |  |
| 25 | Coastal Dusk | 3 | 178 | 3150 | 33.5 | 16% | 29 | 101 |  |
| 26 | Coastal Dusk | 3 | 180 | 3220 | 33.2 | 17% | 29 | 103 |  |
| 27 | Coastal Dusk | 3 | 181 | 3290 | 33.0 | 17% | 29 | 105 |  |
| 28 | Coastal Dusk | 3 | 182 | 3360 | 32.7 | 18% | 29 | 108 |  |
| 29 | Coastal Dusk | 3 | 184 | 3430 | 32.5 | 18% | 29 | 110 |  |
| 30 | Coastal Dusk | 3 | 185 | 4025 | 27.4 | 29% | 31 | 129 | Yes |
| 31 | Pine Mountain | 4 | 186 | 3570 | 31.9 | 19% | 31 | 114 |  |
| 32 | Pine Mountain | 4 | 188 | 3640 | 31.7 | 19% | 31 | 117 |  |
| 33 | Pine Mountain | 4 | 189 | 3710 | 31.4 | 20% | 31 | 119 |  |
| 34 | Pine Mountain | 4 | 191 | 3780 | 31.2 | 20% | 31 | 121 |  |
| 35 | Pine Mountain | 4 | 192 | 3850 | 30.9 | 21% | 31 | 123 |  |
| 36 | Pine Mountain | 4 | 193 | 3920 | 30.6 | 21% | 31 | 126 |  |
| 37 | Pine Mountain | 4 | 195 | 3990 | 30.4 | 22% | 31 | 128 |  |
| 38 | Pine Mountain | 4 | 196 | 4060 | 30.1 | 22% | 31 | 130 |  |
| 39 | Pine Mountain | 4 | 197 | 4130 | 29.9 | 23% | 31 | 132 |  |
| 40 | Pine Mountain | 4 | 199 | 4830 | 25.2 | 33% | 33 | 155 | Yes |
| 41 | Snow Pass | 4 | 200 | 4270 | 29.3 | 23% | 33 | 137 |  |
| 42 | Snow Pass | 4 | 201 | 4340 | 29.1 | 24% | 33 | 139 |  |
| 43 | Snow Pass | 4 | 203 | 4410 | 28.8 | 24% | 33 | 141 |  |
| 44 | Snow Pass | 4 | 204 | 4480 | 28.6 | 25% | 33 | 144 |  |
| 45 | Snow Pass | 4 | 206 | 4550 | 28.3 | 25% | 33 | 146 |  |
| 46 | Snow Pass | 4 | 207 | 4620 | 28.0 | 26% | 33 | 148 |  |
| 47 | Snow Pass | 4 | 208 | 4690 | 27.8 | 26% | 33 | 150 |  |
| 48 | Snow Pass | 4 | 210 | 4760 | 27.5 | 27% | 33 | 153 |  |
| 49 | Snow Pass | 4 | 211 | 4830 | 27.3 | 27% | 33 | 155 |  |
| 50 | Snow Pass | 4 | 212 | 5635 | 22.9 | 38% | 35 | 181 | Yes |
| 51 | Neon Night | 4 | 214 | 4970 | 26.7 | 28% | 35 | 159 |  |
| 52 | Neon Night | 4 | 215 | 5040 | 26.5 | 28% | 35 | 162 |  |
| 53 | Neon Night | 4 | 217 | 5110 | 26.2 | 29% | 35 | 164 |  |
| 54 | Neon Night | 4 | 218 | 5180 | 26.0 | 29% | 35 | 166 |  |
| 55 | Neon Night | 4 | 219 | 5250 | 25.7 | 30% | 35 | 168 |  |
| 56 | Neon Night | 4 | 221 | 5320 | 25.4 | 30% | 35 | 171 |  |
| 57 | Neon Night | 4 | 222 | 5390 | 25.2 | 31% | 35 | 173 |  |
| 58 | Neon Night | 4 | 223 | 5460 | 24.9 | 31% | 35 | 175 |  |
| 59 | Neon Night | 4 | 225 | 5530 | 24.7 | 32% | 35 | 177 |  |
| 60 | Neon Night | 4 | 226 | 6440 | 20.7 | 42% | 37 | 207 | Yes |
| 61 | Canyon Rush | 4 | 227 | 5670 | 24.1 | 32% | 37 | 182 |  |
| 62 | Canyon Rush | 4 | 229 | 5740 | 23.9 | 33% | 37 | 184 |  |
| 63 | Canyon Rush | 4 | 230 | 5810 | 23.6 | 33% | 37 | 186 |  |
| 64 | Canyon Rush | 4 | 232 | 5880 | 23.4 | 34% | 37 | 189 |  |
| 65 | Canyon Rush | 4 | 233 | 5950 | 23.1 | 34% | 37 | 191 |  |
| 66 | Canyon Rush | 4 | 234 | 6020 | 22.8 | 35% | 37 | 193 |  |
| 67 | Canyon Rush | 4 | 236 | 6090 | 22.6 | 35% | 37 | 195 |  |
| 68 | Canyon Rush | 4 | 237 | 6160 | 22.3 | 36% | 37 | 198 |  |
| 69 | Canyon Rush | 4 | 238 | 6230 | 22.1 | 36% | 37 | 200 |  |
| 70 | Canyon Rush | 4 | 240 | 7245 | 18.5 | 47% | 39 | 232 | Yes |
| 71 | Rain City | 5 | 241 | 6370 | 21.5 | 37% | 39 | 204 |  |
| 72 | Rain City | 5 | 242 | 6440 | 21.3 | 37% | 39 | 207 |  |
| 73 | Rain City | 5 | 244 | 6510 | 21.0 | 38% | 39 | 209 |  |
| 74 | Rain City | 5 | 245 | 6580 | 20.8 | 38% | 39 | 211 |  |
| 75 | Rain City | 5 | 247 | 6650 | 20.5 | 39% | 39 | 213 |  |
| 76 | Rain City | 5 | 248 | 6720 | 20.2 | 39% | 39 | 216 |  |
| 77 | Rain City | 5 | 249 | 6790 | 20.0 | 40% | 39 | 218 |  |
| 78 | Rain City | 5 | 251 | 6860 | 19.7 | 40% | 39 | 220 |  |
| 79 | Rain City | 5 | 252 | 6930 | 19.5 | 41% | 39 | 222 |  |
| 80 | Rain City | 5 | 253 | 8050 | 16.3 | 51% | 41 | 258 | Yes |
| 81 | Volcano Pass | 5 | 255 | 7070 | 18.9 | 41% | 41 | 227 |  |
| 82 | Volcano Pass | 5 | 256 | 7140 | 18.7 | 42% | 41 | 229 |  |
| 83 | Volcano Pass | 5 | 258 | 7210 | 18.4 | 42% | 41 | 231 |  |
| 84 | Volcano Pass | 5 | 259 | 7280 | 18.2 | 43% | 41 | 234 |  |
| 85 | Volcano Pass | 5 | 260 | 7350 | 17.9 | 43% | 41 | 236 |  |
| 86 | Volcano Pass | 5 | 262 | 7420 | 17.6 | 44% | 41 | 238 |  |
| 87 | Volcano Pass | 5 | 263 | 7490 | 17.4 | 44% | 41 | 240 |  |
| 88 | Volcano Pass | 5 | 264 | 7560 | 17.1 | 45% | 41 | 243 |  |
| 89 | Volcano Pass | 5 | 266 | 7630 | 16.9 | 45% | 41 | 245 |  |
| 90 | Volcano Pass | 5 | 267 | 8855 | 14.1 | 55% | 43 | 284 | Yes |
| 91 | Apex Circuit | 5 | 268 | 7770 | 16.3 | 46% | 43 | 249 |  |
| 92 | Apex Circuit | 5 | 270 | 7840 | 16.1 | 46% | 43 | 252 |  |
| 93 | Apex Circuit | 5 | 271 | 7910 | 15.8 | 47% | 43 | 254 |  |
| 94 | Apex Circuit | 5 | 273 | 7980 | 15.6 | 47% | 43 | 256 |  |
| 95 | Apex Circuit | 5 | 274 | 8050 | 15.3 | 48% | 43 | 258 |  |
| 96 | Apex Circuit | 5 | 275 | 8120 | 15.0 | 48% | 43 | 261 |  |
| 97 | Apex Circuit | 5 | 277 | 8190 | 14.8 | 49% | 43 | 263 |  |
| 98 | Apex Circuit | 5 | 278 | 8260 | 14.5 | 49% | 43 | 265 |  |
| 99 | Apex Circuit | 5 | 279 | 8330 | 14.3 | 50% | 43 | 267 |  |
| 100 | Apex Circuit | 5 | 281 | 9660 | 11.9 | 60% | 45 | 310 | Yes |
