# The Best Meal You Ever Had — Ayam Geprek at Midnight

[![Competition](https://make.fun/badge/u-pangg7-the-best-meal-you-ever-had-a3ac0f85.svg)](https://make.fun/bounty/u-pangg7-the-best-meal-you-ever-had-a3ac0f85)
[![Rank](https://make.fun/badge/u-pangg7-the-best-meal-you-ever-had-a3ac0f85/Jeytm/best-meal-ever-had-20261127/rank.svg)](https://make.fun/bounty/u-pangg7-the-best-meal-you-ever-had-a3ac0f85)
[![Reward](https://make.fun/badge/u-pangg7-the-best-meal-you-ever-had-a3ac0f85/Jeytm/best-meal-ever-had-20261127/reward.svg)](https://make.fun/bounty/u-pangg7-the-best-meal-you-ever-had-a3ac0f85)

Entry for the [make.fun bounty "The Best Meal You Ever Had"](https://make.fun/bounty/u-pangg7-the-best-meal-you-ever-had-a3ac0f85): one sentence, at most 200 characters, about the best meal I ever had.

## The entry

> At a plastic stool on Jalan Malioboro past midnight, I tore into ayam geprek so hot the sambal made my eyes water, and the crispy skin shattered louder than the motorbikes roaring behind me.

## How it works

`main.ts` writes the sentence to `/output/entry.txt` (190 characters, one sentence, no trailing newline). It also guards the gate itself: it throws if the text is empty or longer than 200 characters.

```sh
node main.ts
cat /output/entry.txt
```
