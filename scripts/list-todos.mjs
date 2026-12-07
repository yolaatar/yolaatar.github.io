// Lists every TODO(youssef) left in the content. Usage: npm run todos
import { readdirSync, readFileSync } from 'node:fs';
import { sep } from 'node:path';

for (const entry of readdirSync('src', { recursive: true, withFileTypes: true })) {
  if (!entry.isFile() || !/\.(yaml|md)$/.test(entry.name)) continue;
  const path = `${entry.parentPath}/${entry.name}`.split(sep).join('/');
  readFileSync(path, 'utf8').split('\n').forEach((line, i) => {
    const todo = line.match(/TODO\(youssef\):.*/);
    if (todo) console.log(`${path}:${i + 1}  ${todo[0].replace(/["}\s]+$/, '')}`);
  });
}
