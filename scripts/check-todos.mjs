import fs from 'node:fs';
import path from 'node:path';

if (process.env.ALLOW_TODOS === '1') {
  console.warn('ALLOW_TODOS=1 set: skipping production TODO check.');
  process.exit(0);
}

const contentDir = path.join(process.cwd(), 'src', 'content');
const hits = [];

function scan(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      scan(fullPath);
    } else if (/\.(ts|tsx)$/.test(entry.name)) {
      const lines = fs.readFileSync(fullPath, 'utf8').split(/\r?\n/);
      lines.forEach((line, index) => {
        if (/TODO:\s*\[/.test(line)) {
          hits.push({
            file: path.relative(process.cwd(), fullPath).replace(/\\/g, '/'),
            line: index + 1,
            text: line.trim(),
          });
        }
      });
    }
  }
}

if (fs.existsSync(contentDir)) {
  scan(contentDir);
}

if (hits.length > 0) {
  console.error(`\nProduction build blocked: found ${hits.length} unfilled TODO marker(s) in src/content/:\n`);
  for (const hit of hits) {
    console.error(`  ${hit.file}:${hit.line}  ${hit.text}`);
  }
  console.error('\nReplace all TODO: markers with real facts before deploying to production.\n');
  process.exit(1);
}
