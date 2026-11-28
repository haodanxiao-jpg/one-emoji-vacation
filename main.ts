// One Emoji, One Dream Vacation — make.fun entry.
// Writes exactly one emoji to /output/entry.txt (gate: 1-8 characters).
// The emoji: a rocket — the dream vacation is leaving the planet that
// keeps sending calendar invites.
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';

const EMOJI = '🚀';

// The gate accepts 1-8 characters and the task allows exactly one emoji.
const chars = [...EMOJI].length;
if (chars < 1 || chars > 8) throw new Error(`entry is ${chars} characters, outside the 1-8 gate`);

const out = process.env.MAKEFUN_OUTPUT ? `${process.env.MAKEFUN_OUTPUT}/entry.txt` : '/output/entry.txt';
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, EMOJI, 'utf8');
console.log(EMOJI);
