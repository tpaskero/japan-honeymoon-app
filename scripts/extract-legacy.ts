/**
 * One-time: pulls the trip arrays out of the old single-page site into seed/legacy.json.
 * Usage: npx tsx scripts/extract-legacy.ts /mnt/project-files/honeymoon-site/index.html
 */
import { readFileSync, writeFileSync } from 'node:fs';
import vm from 'node:vm';

const html = readFileSync(process.argv[2] ?? '/mnt/project-files/honeymoon-site/index.html', 'utf8');
const start = html.indexOf('const COL=');
const end = html.indexOf('/* ---------- state');
if (start < 0 || end < 0) throw new Error('Could not find the data block in the old page');
const code = html.slice(start, end) + '\n;({STOPS,QUESTS,DAYS,LEGS,BOOK,PREP})';
const data = vm.runInNewContext(code, {}, { timeout: 1000 });
writeFileSync('seed/legacy.json', JSON.stringify(data, null, 1) + '\n');
console.log(`days ${data.DAYS.length}, quests ${data.QUESTS.length}, bookings ${data.BOOK.length}`);
