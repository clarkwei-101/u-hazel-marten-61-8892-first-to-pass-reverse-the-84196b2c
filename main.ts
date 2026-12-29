import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, basename } from 'node:path';

const INPUT_DIR = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const splitAtNewline = (text: string, size = 8192): string[] => {
  let i = 0, pos = 0;
  for (; i < text.length; i++) {
    if (text.charCodeAt(i) === 10) {
      const chunk = text.slice(pos, i + 1);
      pos = i + 1;
      if (chunk.length > size) throw new Error('line > 2 MiB');
    }
  }
  return text.slice(pos === text.length ? 0 : pos).split('\n');
};

const INPUT_FILE = join(INPUT_DIR, [...readdirSync(INPUT_DIR).filter((f) => f.endsWith('.in'))][0] as string);
const caseName = basename(INPUT_DIR);

const raw = readFileSync(INPUT_FILE, 'utf8').trim();
const snapshot = (raw.charCodeAt(0) === 123 || raw.charCodeAt(0) === 91)
  ? JSON.parse(raw)
  : { content: raw };

const answer = splitAtNewline(snapshot.content).reverse().join('\n') + '\n';
const outName = snapshot.id ?? basename(INPUT_FILE);

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, outName + '.out'), answer, 'utf8');
