# Natural proportions

In the Studio: **Body → Natural proportions**. For the eight grown-ups. There are no body controls for children, and every function in `src/natural-body.js` refuses them.

- **Natural proportions, On or Off** (off at first). When you move a slider, others follow a little. Longer shins bring longer thighs and arms. Wider hips bring a deeper chest and stronger thighs and arms.
- **New natural body.** Each tap makes another body near this character. Undo brings back the one before. The number of a body is not shown: to have it again later, save the body or the project.
- **A slider you have moved stays where you put it**, until you choose or open another body. This is remembered on your device, beside the body.
- Muscle, body form, bust, support, face and clothes are never changed.

Both only set the sliders that are there already. So projects, body files, Undo, body types, Explore and saved GLB and VRM files work as before, and nothing runs while nobody touches a slider.

## Where the numbers come from

`src/body-links.js` was made from [GNM Body](https://github.com/google/GNM), Copyright 2026 Google LLC, Apache License 2.0. The licence text is in web/GNM-LICENSE.txt. The model itself is not in this repository, nor is any point of it. This is how the table was made:

1. **4000 bodies were drawn** as Google describes it: bone lengths and skin from a normal distribution, with the links between bones that come with the model. Faces and hands were drawn too.
2. **Each body was put into the same standing pose and measured with a tape**: height, thigh, shin, upper arm, forearm, trunk, shoulders, neck, hand and foot length, foot width, volume, and the girths of neck, chest, waist, hips, upper arm, forearm, wrist, thigh, calf and ankle. A girth is a tape around the closed cut of the skin, square to the bone. Known changes were found again within 3 mm.
3. **Only two things were kept**: how much each size differs between people (`sd`), and which sizes go together (`link`). Bones and girths are two separate lists, because the model draws them apart. What the bones do to the girths was taken out first.
4. **Our own eight adults were measured with the same tape**, with each slider at -100, 0 and 100 (`adults`). These numbers have nothing from the model. `off` says how far a character is from the average of the drawn people.

A test compares the table with the bones on the screen. If the body files change, the table has to be made again.

## How a slider takes others along

When a slider moves, `together()` asks what the other sizes usually are when this one is so much larger. Then it looks for the slider values that come nearest to that.

- Everything is a difference from the body before. A character with long legs keeps them. Nobody is pulled to the average.
- Another slider goes at most half as far as yours. When you move the neck, a forearm, the hands, the ankles or the feet, the others go at most a quarter as far.
- **The data say nothing about weight and height**, so no girth slider moves when you change the height.
- Height, chest width, abdomen and seat lead, but never follow.
- Move sliders away and back, in any order, and you have the same body again.

`another()` draws a new body with the same links. Of eight drawn bodies it takes the one nearest to the drawn people. No slider goes more than 60 steps. Nobody gets thinner than 18.5 litres per square metre of height, or than the character itself if it is thinner.

## Is it nearer to real people?

Tested on the real mesh against 1000 newly drawn people that the table had never seen.

| 25 sliders, eight adults, 40 steps up and down | One slider alone | Others follow |
|---|--:|--:|
| How odd the change is as a whole (smaller is better) | 0.257 | **0.210**, better in 80 % of 400 pairs |
| How far the other sizes are from what is usual for this change | 0.48 cm | **0.35 cm** |

It is clearest for bones, arms and calves. By the first measure it is not better for height, neck, waist and abdomen, where the difference is small.

| 240 new bodies (1 = as far as a usual person is from the average) | |
|---|--:|
| The characters as they come | 3.20 |
| New natural bodies | **2.85**, in 90 % nearer than the character itself |

Our adults have long shins and a short trunk on purpose, and that stays.

## Clothes

Counted on eight new bodies for each of the eight adults, with natural movement on: points of the skin that lie more than 1 mm outside the cloth, but inside it on the body the character comes with. Standing still:

| | On average | Most | No point at all | At most three |
|---|--:|--:|--:|--:|
| Kits and own designs | 0.2 | 4 | 92 % | 98 % |
| Costumes | 1.8 | 31 | 55 % | 85 % |
| Outfits from the library | 0.9 | 22 | 63 % | 93 % |

The space suit is the weakest: up to 31 points at the upper back. While dancing, there are nearly as few as on the body the character comes with (1.2 instead of 1.0, 8.7 instead of 7.9, and 9.4 instead of 9.0).

## What this cannot say

- The scans behind the model are of adults, mostly from North America and Europe, and the file does not say who is a woman or a man. Bodies from other regions can be natural and still look unusual here.
- "Usual" is not "right". Nothing changes unless you move a slider or tap the button.
