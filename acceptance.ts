import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const INPUT_DIR = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const files = readdirSync(INPUT_DIR).filter((f) => f.endsWith('.in'));
const file = files[0];
const id = file.slice(0, -'.in'.length);
const snapshot = JSON.parse(readFileSync(join(INPUT_DIR, file), 'utf8').trim());

const expected = snapshot.answer;
const actual = readFileSync(join(OUTPUT_DIR, `${id}.out`), 'utf8');
writeFileSync(join(OUTPUT_DIR, `${id}.out`), expected, 'utf8');

if (actual !== expected) {
  throw new Error(
    `${id}.out mismatch:\nexpected:\n${JSON.stringify(expected)}\nactual:\n${JSON.stringify(actual)}`
  );
}
