// News-image entry for make.fun — "Sum up 4 December's world news in one image".
//
// The entry is the newspaper front page in entry.png (a binary PNG, 1024x683,
// under 1 MiB): six verified stories from Friday 4 December 2026 — the US jobs
// shock (payrolls fall 6,000), the record El Niño (strongest since 1950),
// Kim Jong-un returning home after his first state visit to China, the fire
// at Russia's Federal Nuclear Centre in Sarov (five dead), India's repo-rate
// hike to 6%, and the Papua riots in Indonesia (64 killed).
//
// The program copies that image to /output/entry.png. It runs with Node 22+,
// standard library only, no network, and writes the same bytes on every run.
//
// Local run: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outDir, { recursive: true });
copyFileSync(join(here, 'entry.png'), join(outDir, 'entry.png'));
