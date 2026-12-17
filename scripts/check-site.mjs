// Static checks for the site: local references resolve and no unexpected email addresses ship.
import { readFileSync, existsSync, readdirSync, lstatSync } from 'node:fs';
import { join, extname } from 'node:path';
import { buildEs } from './build-es.mjs';

const ROOT = process.cwd();
const ALLOWED_EMAILS = new Set(['carloscastanedo.dev@gmail.com']);
const SKIP_DIRS = new Set(['.git', '.github', '.taste-skill', 'node_modules', 'scripts']);
const TEXT_EXT = new Set(['.html', '.css', '.js', '.json', '.xml', '.txt', '.md', '']);

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    const stat = lstatSync(path); // lstat: a dangling link left by a local tool is skipped, not followed
    if (stat.isSymbolicLink()) return [];
    if (stat.isDirectory()) return SKIP_DIRS.has(name) ? [] : walk(path);
    return [path];
  });
}

const errors = [];
const files = walk(ROOT).filter((f) => TEXT_EXT.has(extname(f)));

for (const file of files) {
  const text = readFileSync(file, 'utf8');
  const rel = file.slice(ROOT.length + 1);

  for (const email of text.match(/[\w.+-]+@[\w-]+(?:\.[\w-]+)*\.[A-Za-z]{2,}\b/g) ?? []) {
    if (!ALLOWED_EMAILS.has(email) && !email.endsWith('@users.noreply.github.com')) {
      errors.push(`${rel}: unexpected email address "${email}"`);
    }
  }

  if (!['.html', '.css', '.js'].includes(extname(file))) continue;
  const refs = [
    ...text.matchAll(/(?:src|href)=["'](\/[^"'#?]*)["']/g),
    ...text.matchAll(/url\(["']?(\/[^"')#?]*)["']?\)/g),
    ...text.matchAll(/['"](\/assets\/[^'"#?]+)['"]/g),
  ].map((m) => m[1]);

  for (const ref of new Set(refs)) {
    if (ref.startsWith('//')) continue;
    const target = join(ROOT, ref.endsWith('/') ? `${ref}index.html` : ref);
    if (!existsSync(target)) errors.push(`${rel}: missing local file for "${ref}"`);
  }
}

// es/index.html must be exactly what build-es.mjs makes from index.html and the dictionary
const esPath = join(ROOT, 'es/index.html');
const expectedEs = buildEs(readFileSync(join(ROOT, 'index.html'), 'utf8'), readFileSync(join(ROOT, 'assets/js/main.js'), 'utf8'));
if (!existsSync(esPath) || readFileSync(esPath, 'utf8') !== expectedEs) {
  errors.push('es/index.html is stale: run `node scripts/build-es.mjs` and commit the result');
}

if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}
console.log(`OK: ${files.length} files checked`);
