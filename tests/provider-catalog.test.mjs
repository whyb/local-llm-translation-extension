import test from 'node:test';
import assert from 'node:assert/strict';
import { ADAPTERS } from '../src/shared/settings.js';
import {
  PROVIDER_CATALOG_VERSION,
  PROVIDER_CATEGORIES,
  PROVIDER_FAMILIES,
  applyProviderPreset,
  providerCategoryCounts,
  providerCategoryForProfile,
  providerVariantById,
  resolveProviderVariant,
  searchProviderFamilies
} from '../src/shared/provider-catalog.js';

const categoryIds = new Set(PROVIDER_CATEGORIES.map((category) => category.id));

test('provider catalog contract is complete and contains no credentials', () => {
  assert.match(PROVIDER_CATALOG_VERSION, /^\d{4}\.\d{2}\.\d{2}$/);
  assert.ok(PROVIDER_FAMILIES.length >= 100);
  const familyIds = new Set();
  const variantIds = new Set();
  for (const family of PROVIDER_FAMILIES) {
    assert.ok(family.id && !familyIds.has(family.id), `duplicate family id: ${family.id}`);
    familyIds.add(family.id);
    assert.ok(categoryIds.has(family.category), `invalid category: ${family.category}`);
    assert.ok(Array.isArray(family.aliases));
    assert.ok(Array.isArray(family.variants) && family.variants.length > 0);
    for (const variant of family.variants) {
      assert.ok(variant.id && !variantIds.has(variant.id), `duplicate variant id: ${variant.id}`);
      variantIds.add(variant.id);
      assert.ok(ADAPTERS.includes(variant.adapter), `invalid adapter: ${variant.adapter}`);
      assert.ok(variant.protocol);
      assert.ok(variant.authType);
      assert.ok(variant.modelDiscovery);
      if (family.category !== 'custom') assert.match(variant.baseUrl, /^https?:\/\//);
      assert.equal(Object.prototype.hasOwnProperty.call(variant, 'apiKey'), false);
    }
  }
});

test('provider search covers names, Chinese aliases, domains and protocols', () => {
  assert.deepEqual(searchProviderFamilies('月之暗面', 'all').map((family) => family.name), ['Kimi / Moonshot AI（月之暗面）']);
  assert.ok(searchProviderFamilies('深度求索', 'all').some((family) => family.name === 'DeepSeek'));
  assert.ok(searchProviderFamilies('openrouter.ai', 'all').some((family) => family.name === 'OpenRouter'));
  assert.ok(searchProviderFamilies('anthropic messages', 'all').length > 0);
  assert.ok(searchProviderFamilies('api', 'all').length > 50, 'generic API stop-word should not collapse search');
  assert.deepEqual(searchProviderFamilies('provider-that-does-not-exist', 'all'), []);
});

test('category counts and filters remain consistent', () => {
  const counts = providerCategoryCounts('');
  assert.equal(counts.all, PROVIDER_FAMILIES.length);
  const local = searchProviderFamilies('', 'local');
  assert.ok(local.some((family) => family.name === 'llama.cpp'));
  assert.ok(local.every((family) => family.category === 'local'));
  assert.equal(counts.local, local.length);
});

test('applying a preset fills the endpoint snapshot without replacing tuning fields', () => {
  const variant = providerVariantById('provider-038-deepseek-variant-1');
  assert.ok(variant);
  const profile = applyProviderPreset({
    id: 'profile-9',
    name: 'Provider 9',
    adapter: 'openai',
    baseUrl: '',
    batchSize: 17,
    timeoutMs: 45000
  }, variant.variant.id);
  assert.equal(profile.presetId, variant.variant.id);
  assert.equal(profile.adapter, 'openai');
  assert.equal(profile.baseUrl, 'https://api.deepseek.com/v1');
  assert.equal(profile.modelsUrl, 'https://api.deepseek.com/models');
  assert.match(profile.name, /DeepSeek/);
  assert.equal(profile.batchSize, 17);
  assert.equal(profile.timeoutMs, 45000);
});

test('legacy profiles resolve by exact adapter and URL and fall back to local/custom categories', () => {
  const legacy = { adapter: 'openai', baseUrl: 'https://api.deepseek.com/v1' };
  assert.equal(resolveProviderVariant(legacy)?.family.name, 'DeepSeek');
  assert.equal(providerCategoryForProfile(legacy), 'cn_official');
  assert.equal(providerCategoryForProfile({ adapter: 'openai', baseUrl: 'http://127.0.0.1:4567/v1' }), 'local');
  assert.equal(providerCategoryForProfile({ adapter: 'openai', baseUrl: 'https://example.invalid/v1' }), 'custom');
});