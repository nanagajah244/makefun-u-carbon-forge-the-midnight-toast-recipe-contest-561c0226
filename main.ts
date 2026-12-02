// The Midnight Toast Recipe Contest — program/v1 entry.
// Writes one toast recipe (one slice of bread, four pantry ingredients)
// to /output/entry.txt. Deterministic: same bytes on every run.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = `Midnight Honey-Chilli Cheddar Toast

Toast one thick-cut slice of sourdough until golden, 2 minutes. While it is still hot, spread on 15g salted butter so it melts into every crumb. Pile on 30g grated mature cheddar and grill 2 minutes until it bubbles and blisters at the edges. Drizzle over 1 teaspoon runny honey and scatter 1/4 teaspoon chilli flakes on top. Sweet honey pools in the golden craters, the butter crackles salty underneath, and the chilli leaves a slow warm hum. One slice, four pantry things, four minutes — eat it standing up, over the sink, before the cheese sets.
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
