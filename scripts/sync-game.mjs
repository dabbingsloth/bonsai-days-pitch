// Copies the Bonsai Days drawing code (trees, pots, title art) into game/ so the deck can draw with it.
// Run `node scripts/sync-game.mjs` after the game changes.
import { cpSync, mkdirSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const FILES = ['util.js', 'defs.js', 'tree.js', 'pots.js', 'art.js'];
const from = process.env.BONSAI_DIR ?? join(homedir(), 'bonsai-days');
const to = fileURLToPath(new URL('../game/', import.meta.url));

mkdirSync(to, { recursive: true });
for (const f of FILES) cpSync(join(from, 'js', f), join(to, f));
console.log(`Copied ${FILES.length} files from ${from}/js -> game/`);
