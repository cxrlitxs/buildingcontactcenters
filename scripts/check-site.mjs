// Static checks for the site: local references resolve and no unexpected email addresses ship.
import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { join, extname } from 'node:path';

const ROOT = process.cwd();
const ALLOWED_EMAILS = new Set(['carloscastanedo.dev@gmail.com']);
const SKIP_DIRS = new Set(['.git', '.github', 'node_modules', 'scripts']);
const TEXT_EXT = new Set(['.html', '.css', '.js', '.json', '.xml', '.txt', '.md', '']);

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return SKIP_DIRS.has(name) ? [] : walk(path);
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

if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}
console.log(`OK: ${files.length} files checked`);
