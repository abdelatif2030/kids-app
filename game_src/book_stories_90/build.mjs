#!/usr/bin/env node
/* build.mjs — copy the 90-collection player source into assets/book_stories_90/.
   Usage: node build.mjs [--standalone <dir> <storyId>]
   --standalone also copies the Tajawal fonts, the library and ONE story
   folder into <dir> so the demo can be zipped and run anywhere with a
   static server (the owner's playable-copy delivery style). */
import { cpSync, copyFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const repo = join(here, '..', '..');
const out = join(repo, 'assets', 'book_stories_90', 'index.html');
mkdirSync(dirname(out), { recursive: true });
copyFileSync(join(here, 'src', 'index.html'), out);
copyFileSync(join(here, 'library.json'), join(repo, 'assets', 'book_stories_90', 'library.json'));
console.log('built', out, '+ library.json');

const si = process.argv.indexOf('--standalone');
if (si > -1) {
  const dir = process.argv[si + 1];
  const storyId = process.argv[si + 2];
  mkdirSync(join(dir, 'fonts'), { recursive: true });
  copyFileSync(out, join(dir, 'index.html'));
  copyFileSync(join(here, 'library.json'), join(dir, 'library.json'));
  for (const f of ['Tajawal-Regular.ttf', 'Tajawal-Bold.ttf'])
    copyFileSync(join(repo, 'assets', 'fonts', f), join(dir, 'fonts', f));
  if (storyId)
    cpSync(join(repo, 'assets', 'book_stories_90', storyId),
           join(dir, storyId), { recursive: true });
  console.log('standalone bundle ->', dir, storyId ? `(+ ${storyId})` : '');
}
