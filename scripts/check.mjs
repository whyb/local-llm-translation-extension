import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const forbidden = [/\beval\s*\(/, /new\s+Function\s*\(/, /innerHTML\s*=/, /insertAdjacentHTML\s*\(/];
const files = [];
async function walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) await walk(full);
    else files.push(full);
  }
}
await walk(path.join(root, 'src'));
for (const file of files.filter((entry) => /\.(js|html|css)$/.test(entry))) {
  const source = await readFile(file, 'utf8');
  for (const pattern of forbidden) {
    if (pattern.test(source)) throw new Error(`${path.relative(root, file)} contains forbidden pattern ${pattern}`);
  }
  if (file.endsWith('.js')) {
    const result = spawnSync(process.execPath, ['--check', file], { encoding: 'utf8' });
    if (result.status !== 0) throw new Error(`${path.relative(root, file)} syntax error\n${result.stderr}`);
    const importPattern = /from\s+['"](\.[^'"]+)['"]/g;
    for (const match of source.matchAll(importPattern)) {
      const target = path.resolve(path.dirname(file), match[1]);
      try { await readFile(target); }
      catch { throw new Error(`${path.relative(root, file)} imports missing ${match[1]}`); }
    }
  }
}
for (const manifestFile of ['manifest.json', 'manifest.chrome.json', 'manifest.firefox.json']) {
  const manifest = JSON.parse(await readFile(path.join(root, manifestFile), 'utf8'));
  if (!manifest.default_locale) continue;

  if (manifest.name !== '__MSG_extensionName__' || manifest.description !== '__MSG_extensionDescription__') {
    throw new Error(`${manifestFile} must use Edge-detectable extensionName and extensionDescription placeholders`);
  }

  const localeRoot = path.join(root, '_locales');
  const localeEntries = await readdir(localeRoot, { withFileTypes: true });
  if (!localeEntries.some((entry) => entry.isDirectory() && entry.name === manifest.default_locale)) {
    throw new Error(`${manifestFile} default_locale ${manifest.default_locale} has no messages.json`);
  }

  for (const entry of localeEntries.filter((item) => item.isDirectory())) {
    const messages = JSON.parse(await readFile(path.join(localeRoot, entry.name, 'messages.json'), 'utf8'));
    const messageKeys = new Set([...JSON.stringify(manifest).matchAll(/__MSG_([A-Za-z0-9_]+)__/g)].map((match) => match[1]));
    for (const key of messageKeys) {
      if (typeof messages[key]?.message !== 'string' || !messages[key].message.trim()) {
        throw new Error(`_locales/${entry.name}/messages.json is missing ${key}`);
      }
    }
  }
}
console.log(`checked ${files.length} source files; imports resolve; no forbidden dynamic HTML execution or remote runtime references`);
