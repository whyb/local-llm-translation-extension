import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const read = (path) => readFile(new URL(path, import.meta.url), 'utf8');

test('provider editor closes before optional endpoint probing', async () => {
  const source = await read('../src/ui/options/providers.js');
  const start = source.indexOf("const save = button('Save changes'");
  const end = source.indexOf('footer.append(feedback, test, cancel, save)', start);
  assert.ok(start >= 0 && end > start);
  const saveHandler = source.slice(start, end);
  assert.match(saveHandler, /closeDialog\(\);\s*render\(\);\s*if \(shouldProbe\)/s);
  assert.match(saveHandler, /void Promise\.resolve\(\)[\s\S]*?probe-profile-request/);
  assert.doesNotMatch(saveHandler, /await sendRuntimeMessage\(\{\s*type: 'refresh-models-request'/);
});

test('provider editor tests the unsaved draft and places Test before Cancel', async () => {
  const source = await readFile(new URL('../src/ui/options/providers.js', import.meta.url), 'utf8');
  assert.match(source, /footer\.append\(feedback, test, cancel, save\)/);
  assert.match(source, /testProfile\(cloneProfile\(draft\), testStatus, test\)/);
  const testStart = source.indexOf("const test = button('Test'");
  const footerAppend = source.indexOf('footer.append(feedback, test, cancel, save)', testStart);
  assert.ok(testStart >= 0 && footerAppend > testStart);
});

test('provider test and model refresh preflight endpoint host permission', async () => {
  const source = await readFile(new URL('../src/ui/options/providers.js', import.meta.url), 'utf8');
  assert.match(source, /hostPatternForUrl\(baseUrl\)/);
  assert.match(source, /ensureEndpointPermission\(url\)/);
  assert.match(source, /profile\?\.modelsUrl/);

  const fetchStart = source.indexOf("const fetchModels = button('Fetch models'");
  const fetchEnd = source.indexOf('modelActions.append', fetchStart);
  assert.ok(fetchStart >= 0 && fetchEnd > fetchStart);
  const fetchHandler = source.slice(fetchStart, fetchEnd);
  assert.ok(fetchHandler.indexOf('await ensureProfilePermission(draft);') < fetchHandler.indexOf("type: 'refresh-models-request'"));

  const testStart = source.indexOf('async function testProfile');
  const testEnd = source.indexOf('\n}', testStart);
  assert.ok(testStart >= 0 && testEnd > testStart);
  const testHandler = source.slice(testStart, testEnd);
  assert.ok(testHandler.indexOf('await ensureProfilePermission(profile);') < testHandler.indexOf("type: 'test-connection-request'"));
});

test('options save writes locally before notifying the background', async () => {
  const source = await read('../src/ui/options/options.js');
  const directWrite = source.indexOf('settings = normalizeSettings(await saveSettings(settings));');
  const backgroundNotify = source.indexOf("sendRuntimeMessage({ type: 'save-settings', settings })", directWrite);
  assert.ok(directWrite >= 0);
  assert.ok(backgroundNotify > directWrite);
  assert.match(source, /void Promise\.resolve\(\)[\s\S]*?\.catch\(\(\) => \{\}\);/);
});
test('provider add flow uses the searchable catalog and keeps a custom escape hatch', async () => {
  const source = await read('../src/ui/options/providers.js');
  assert.match(source, /button\('Add provider', 'primary', \(\) => openProviderPicker\(ctx\)\)/);
assert.ok(source.includes("button('Add custom', 'secondary', () => openProviderEditor(ctx, null, { isNew: true, custom: true }))"));
  assert.match(source, /searchProviderFamilies\(query, selectedCategory\)/);
  assert.match(source, /providerCategoryCounts\(query\)/);
  assert.match(source, /use this provider|Use this provider/i);
});

test('provider editor exposes preset source, known models and model discovery URL', async () => {
  const source = await read('../src/ui/options/providers.js');
  assert.match(source, /Provider source/);
  assert.match(source, /Known model examples/);
  assert.match(source, /Model discovery URL/);
  assert.match(source, /draft\.modelsUrl = value\.trim\(\) \|\| null/);
  assert.match(source, /resolveProviderVariant\(draft\)/);
});
