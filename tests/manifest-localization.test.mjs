import test from 'node:test';
import assert from 'node:assert/strict';
import { readdir, readFile } from 'node:fs/promises';
import { SUPPORTED_LOCALES } from '../src/shared/settings.js';

const root = new URL('../', import.meta.url);
const manifests = ['manifest.json', 'manifest.chrome.json', 'manifest.firefox.json'];
const chromiumLocale = {
  'zh-TW': 'zh_TW',
  'zh-CN': 'zh_CN',
  pt: 'pt_BR'
};

for (const file of manifests) {
  test(`${file} uses Edge-detectable manifest localization`, async () => {
    const manifest = JSON.parse(await readFile(new URL(file, root), 'utf8'));
    assert.equal(manifest.default_locale, 'en');
    assert.equal(manifest.name, '__MSG_extensionName__');
    assert.equal(manifest.description, '__MSG_extensionDescription__');
    assert.equal(manifest.action.default_title, '__MSG_extensionName__');
  });
}

test('manifest locale catalogs cover every supported UI locale', async () => {
  const entries = await readdir(new URL('_locales/', root), { withFileTypes: true });
  const directories = new Set(entries.filter((entry) => entry.isDirectory()).map((entry) => entry.name));
  const expected = new Set(['en']);

  for (const locale of SUPPORTED_LOCALES) {
    if (locale === 'pt') {
      expected.add('pt_BR');
      expected.add('pt_PT');
      continue;
    }
    expected.add(chromiumLocale[locale] ?? locale);
  }

  assert.deepEqual([...directories].sort(), [...expected].sort());
});

test('every locale contains all manifest message references', async () => {
  const manifest = JSON.parse(await readFile(new URL('manifest.chrome.json', root), 'utf8'));
  const messageKeys = new Set([...JSON.stringify(manifest).matchAll(/__MSG_([A-Za-z0-9_]+)__/g)].map((match) => match[1]));
  assert.deepEqual([...messageKeys].sort(), [
    'extensionDescription',
    'extensionName',
    'toggleRenderModeDescription',
    'translateSelectionDescription'
  ]);

  const entries = await readdir(new URL('_locales/', root), { withFileTypes: true });
  for (const entry of entries.filter((item) => item.isDirectory())) {
    const messages = JSON.parse(await readFile(new URL(`_locales/${entry.name}/messages.json`, root), 'utf8'));
    for (const key of messageKeys) {
      assert.equal(typeof messages[key]?.message, 'string', `${entry.name}: ${key}`);
      assert.ok(messages[key].message.trim().length > 0, `${entry.name}: ${key}`);
    }
    assert.ok([...messages.extensionName.message].length <= 75, `${entry.name} extensionName exceeds 75 characters`);
    assert.ok([...messages.extensionDescription.message].length <= 132, `${entry.name} description exceeds 132 characters`);
  }
});

test('extension names are localized for Chinese users', async () => {
  const simplified = JSON.parse(await readFile(new URL('_locales/zh_CN/messages.json', root), 'utf8'));
  const traditional = JSON.parse(await readFile(new URL('_locales/zh_TW/messages.json', root), 'utf8'));
  assert.equal(simplified.extensionName.message, '本地LLM翻译扩展');
  assert.equal(traditional.extensionName.message, '本地LLM翻譯擴充功能');
});

test('build output includes _locales for every browser package', async () => {
  const build = await readFile(new URL('scripts/build.mjs', root), 'utf8');
  assert.match(build, /cp\(path\.join\(root, '_locales'\), path\.join\(target, '_locales'\)/);
});
