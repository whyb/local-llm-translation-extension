import { sendRuntimeMessage } from '../../shared/browser.js';
import { t } from '../../shared/i18n.js';
import { ADAPTER_DEFAULT_BASE_URLS, ADAPTERS, DEFAULT_CONTEXT_LENGTH, ROLES, STRUCTURED_OUTPUT_MODES, createDefaultProfile, resolveProviderProfile } from '../../shared/settings.js';
import {
  PROVIDER_CATALOG_VERSION,
  PROVIDER_CATEGORIES,
  applyProviderPreset,
  providerCategoryCounts,
  providerCategoryForProfile,
  providerFamilyForProfile,
  providerVariantSummary,
  resolveProviderVariant,
  searchProviderFamilies
} from '../../shared/provider-catalog.js';
import { ensureEndpointPermission } from '../../background/site-permissions.js';
import { hostPatternForUrl } from '../../shared/urls.js';
import {
  button, card, check, controlGrid, el, field, formSection, numberInput, selectInput, textArea, textInput
} from './ui-utils.js';

const roleOptions = ROLES.map((role) => ({ value: role, label: role[0].toUpperCase() + role.slice(1) }));
const adapterOptions = ADAPTERS.map((adapter) => ({ value: adapter, label: adapter }));
const STRUCTURED_OUTPUT_LABELS = Object.freeze({
  auto: 'Automatic',
  json_schema: 'JSON schema',
  json_object: 'JSON object',
  'prompt-only': 'Prompt only'
});
const THINKING_MODE_LABELS = Object.freeze({ off: 'Off', default: 'Default', custom: 'Custom' });
const THINKING_EFFORT_LABELS = Object.freeze({ off: 'Off', low: 'Low', medium: 'Medium', high: 'High', max: 'Max' });
const PROVIDER_CATEGORY_LABELS = Object.freeze({
  all: 'All providers',
  official: 'Official APIs',
  cn_official: 'China & regional',
  cloud_provider: 'Cloud platforms',
  aggregator: 'Aggregators & gateways',
  third_party: 'Third-party providers',
  local: 'Local servers',
  custom: 'Custom'
});
function providerCategoryText(categoryId) {
  return t(PROVIDER_CATEGORY_LABELS[categoryId] ?? 'Custom');
}

function cloneProfile(profile) {
  try { return structuredClone(profile); } catch { return JSON.parse(JSON.stringify(profile)); }
}

function selectedProfile(settings) {
  return resolveProviderProfile(settings, 'primary');
}

async function ensureProfilePermission(profile) {
  const baseUrl = typeof profile?.baseUrl === 'string' ? profile.baseUrl.trim() : '';
  if (!baseUrl || !hostPatternForUrl(baseUrl)) throw new Error(t('Base URL is required.'));
  const urls = [baseUrl, typeof profile?.modelsUrl === 'string' ? profile.modelsUrl.trim() : '']
    .filter((value) => value && hostPatternForUrl(value));
  for (const url of urls) {
    if (!await ensureEndpointPermission(url)) throw new Error(t('Site permission was not granted.'));
  }
}

function createProviderDraft(settings, variantId = null) {
  const base = nextProfile(settings.providers.profiles);
  return variantId ? applyProviderPreset(base, variantId) : base;
}

function profileSourceLabel(profile) {
  const family = providerFamilyForProfile(profile);
  if (family) return family.name;
  return t(providerCategoryForProfile(profile) === 'local' ? 'Custom local endpoint' : 'Custom endpoint');
}

const ICON_PATHS = Object.freeze({
  test: [
    'M20 12a8 8 0 1 1-2.34-5.66',
    'M20 4v6h-6'
  ],
  edit: [
    'M4 20h4L20 8l-4-4L4 16v4z',
    'M13.5 6.5l4 4'
  ],
  delete: [
    'M4 7h16',
    'M9 7V4h6v3',
    'M7 7l1 13h8l1-13',
    'M10 11v5',
    'M14 11v5'
  ]
});

function iconSvg(paths) {
  const namespace = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(namespace, 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('focusable', 'false');
  for (const data of paths) {
    const path = document.createElementNS(namespace, 'path');
    path.setAttribute('d', data);
    path.setAttribute('fill', 'none');
    path.setAttribute('stroke', 'currentColor');
    path.setAttribute('stroke-width', '1.8');
    path.setAttribute('stroke-linecap', 'round');
    path.setAttribute('stroke-linejoin', 'round');
    svg.append(path);
  }
  return svg;
}

function iconAction(label, iconName, className, onClick) {
  const node = button(label, `provider-action icon-action ${className}`.trim(), onClick);
  node.title = t(label);
  node.replaceChildren(iconSvg(ICON_PATHS[iconName]), el('span', 'visually-hidden', t(label)));
  return node;
}

function nextProfile(profiles) {
  let number = profiles.length + 1;
  while (profiles.some((profile) => profile.id === `profile-${number}`)) number += 1;
  const profile = createDefaultProfile(number - 1, profiles.length === 0 ? 'primary' : 'fallback');
  profile.id = `profile-${number}`;
  profile.name = `Provider ${number}`;
  return profile;
}

export function renderProviders(ctx) {
  const { settings, content, markDirty } = ctx;
  const profiles = settings.providers.profiles;
  const active = selectedProfile(settings);
  const actions = el('div', 'inline-actions provider-list-actions');
  actions.append(
    button('Add provider', 'primary', () => openProviderPicker(ctx)),
    button('Add custom', 'secondary', () => openProviderEditor(ctx, null, { isNew: true, custom: true }))
  );
  const toolbar = el('div', 'provider-list-toolbar');
  const search = textInput('', () => drawList(), 'search', { placeholder: t('Search configured providers'), 'aria-label': t('Search configured providers') });
  const category = selectInput('all', [
    { value: 'all', label: 'All categories' },
    ...PROVIDER_CATEGORIES.filter((entry) => entry.id !== 'all').map((entry) => ({ value: entry.id, label: entry.label }))
  ], () => drawList());
  const count = el('span', 'provider-filter-count');
  toolbar.append(search, category, count);
  const list = el('div', 'provider-list');
  const drawList = () => {
    const query = search.value.trim().toLowerCase();
    const shown = profiles.filter((profile) => {
      if (category.value !== 'all' && providerCategoryForProfile(profile) !== category.value) return false;
      if (!query) return true;
      const family = providerFamilyForProfile(profile);
      const haystack = [profile.name, profile.model, profile.baseUrl, profile.adapter, ...(family?.aliases || [])]
        .filter(Boolean).join('\n').toLowerCase();
      return query.split(/\s+/).filter(Boolean).every((token) => haystack.includes(token));
    });
    count.textContent = t('{shown} of {total} providers', { shown: shown.length, total: profiles.length });
    list.replaceChildren();
    if (!profiles.length) {
      const empty = el('div', 'provider-empty');
      empty.append(
        el('strong', '', t('No providers configured')),
        el('p', 'hint', t('Choose a provider from the local catalog or add a fully custom endpoint.')),
        button('Browse provider catalog', 'primary', () => openProviderPicker(ctx)),
        button('Add custom provider', 'secondary', () => openProviderEditor(ctx, null, { isNew: true, custom: true }))
      );
      list.append(empty);
    } else if (!shown.length) {
      list.append(el('div', 'provider-filter-empty', t('No configured providers match this search.')));
    } else {
      for (const profile of shown) list.append(providerRow(ctx, profile, active?.id === profile.id));
    }
  };
  drawList();
  const meta = el('p', 'provider-catalog-meta', t('Provider catalog {version} · {count} providers', { version: PROVIDER_CATALOG_VERSION, count: searchProviderFamilies('', 'all').length }));
  content.append(card(
    'Provider profiles',
    'Pick a known provider, search by name or edit every endpoint detail. If none is selected, the first provider is used.',
    actions,
    toolbar,
    list,
    meta
  ));

  const routing = controlGrid(
    'two',
    field('Auto-probe after save', selectInput(settings.providers.autoProbeOnSave ? 'yes' : 'no', [
      { value: 'yes', label: 'Yes — probe changed endpoints after Save' },
      { value: 'no', label: 'No — probe only when asked' }
    ], (value) => { settings.providers.autoProbeOnSave = value === 'yes'; markDirty(); }), 'Checks model availability and endpoint capabilities after settings are saved.'),
    field('Hard error threshold', numberInput(settings.providers.hardErrorThreshold, (value) => { settings.providers.hardErrorThreshold = value ?? 3; markDirty(); }, { min: '1', step: '1' }), 'Stops a translation run after this many consecutive hard failures.')
  );
  content.append(card('Routing', 'These options apply to every provider profile.', routing));
}
function openProviderPicker(ctx) {
  const dialog = el('dialog', 'provider-picker-dialog');
  dialog.setAttribute('aria-labelledby', 'provider-picker-title');
  const shell = el('div', 'provider-picker-shell');
  const header = el('header', 'provider-picker-header');
  const heading = el('div', 'provider-picker-heading');
  heading.append(
    el('h2', '', t('Choose a provider')),
    el('p', 'hint', t('Search the local catalog by name, alias, domain or model. No remote catalog request is made.'))
  );
  heading.querySelector('h2').id = 'provider-picker-title';
  const close = button('Close', 'provider-picker-close', () => closeDialog());
  header.append(heading, close);

  const body = el('div', 'provider-picker-body');
  const categoryNav = el('nav', 'provider-category-nav');
  categoryNav.setAttribute('aria-label', t('Provider categories'));
  const main = el('section', 'provider-picker-main');
  const search = textInput('', () => drawList(), 'search', { placeholder: t('Search providers'), 'aria-label': t('Search providers') });
  search.classList.add('provider-picker-search');
  const resultsHeader = el('div', 'provider-results-header');
  const resultCount = el('span', 'provider-filter-count');
  const customButton = button('Add custom provider', 'secondary', () => chooseCustom());
  customButton.classList.add('provider-custom-shortcut');
  resultsHeader.append(resultCount, customButton);
  const results = el('div', 'provider-results');
  main.append(search, resultsHeader, results);
  body.append(categoryNav, main);
  shell.append(header, body);
  dialog.append(shell);

  let selectedCategory = 'all';
  let activeFamilyId = null;
  let dialogClosing = false;

  const closeDialog = () => {
    if (dialogClosing) return;
    dialogClosing = true;
    try {
      if (dialog.open) dialog.close();
    } catch { /* Edge may reject close while another modal transition is active. */ }
    dialog.remove();
  };

  const chooseCustom = () => {
    closeDialog();
    openProviderEditor(ctx, null, { isNew: true, custom: true });
  };

  const chooseVariant = (variantId) => {
    const draft = createProviderDraft(ctx.settings, variantId);
    closeDialog();
    openProviderEditor(ctx, draft, { isNew: true, presetId: variantId });
  };

  const renderCategoryNav = (counts) => {
    categoryNav.replaceChildren();
    for (const category of PROVIDER_CATEGORIES) {
      const node = el('button', `provider-category-button${selectedCategory === category.id ? ' is-active' : ''}`);
      node.type = 'button';
      node.dataset.category = category.id;
      const copy = el('span', 'provider-category-copy');
      copy.append(el('strong', '', providerCategoryText(category.id)), el('small', '', category.hint));
      node.append(el('span', 'provider-category-count', String(counts[category.id] ?? 0)), copy);
      node.addEventListener('click', () => {
        selectedCategory = category.id;
        activeFamilyId = null;
        drawList();
      });
      categoryNav.append(node);
    }
  };

  const renderFamilyList = (families) => {
    results.replaceChildren();
    if (!families.length) {
      const empty = el('div', 'provider-results-empty');
      empty.append(
        el('strong', '', t('No matching providers')),
        el('p', 'hint', t('Try a provider name, alias or domain, or configure a custom endpoint.')),
        button('Add custom provider', 'primary', () => chooseCustom())
      );
      results.append(empty);
      return;
    }
    for (const family of families) {
      const node = el('button', `provider-catalog-card${family.featured ? ' is-featured' : ''}${activeFamilyId === family.id ? ' is-active' : ''}`);
      node.type = 'button';
      const icon = el('span', `provider-catalog-icon category-${family.category}`, family.name.slice(0, 1).toUpperCase());
      const copy = el('span', 'provider-catalog-copy');
      const title = el('span', 'provider-catalog-title');
      title.append(el('strong', '', family.name), el('span', 'badge provider-category-badge', providerCategoryText(family.category)));
      if (family.featured) title.append(el('span', 'badge provider-featured-badge', t('Popular')));
      copy.append(title, el('span', 'provider-catalog-description', family.description));
      const endpointCount = family.variants.length;
      copy.append(el('small', 'provider-catalog-meta-line', t('{count} endpoints · {protocols}', {
        count: endpointCount,
        protocols: [...new Set(family.variants.map((variant) => variant.protocol))].join(' / ')
      })));
      node.append(icon, copy, el('span', 'provider-catalog-chevron', '›'));
      node.addEventListener('click', () => showFamily(family));
      results.append(node);
    }
  };

  const showFamily = (family) => {
    activeFamilyId = family.id;
    categoryNav.hidden = true;
    main.replaceChildren();
    const back = button('← Back to providers', 'secondary', () => {
      categoryNav.hidden = false;
      main.replaceChildren(search, resultsHeader, results);
      drawList();
    });
    const hero = el('header', 'provider-detail-hero');
    const heroIcon = el('span', `provider-catalog-icon category-${family.category}`, family.name.slice(0, 1).toUpperCase());
    const heroCopy = el('div', 'provider-detail-heading');
    const title = el('div', 'provider-catalog-title');
    title.append(el('h3', '', family.name), el('span', 'badge provider-category-badge', providerCategoryText(family.category)));
    if (family.featured) title.append(el('span', 'badge provider-featured-badge', t('Popular')));
    heroCopy.append(title, el('p', 'provider-detail-description', family.description));
    hero.append(heroIcon, heroCopy);
    const links = el('div', 'provider-detail-links');
    if (family.websiteUrl) {
      const link = el('a', 'provider-detail-link', t('Website'));
      link.href = family.websiteUrl;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      links.append(link);
    }
    if (family.apiKeyUrl) {
      const link = el('a', 'provider-detail-link', t('Get API key'));
      link.href = family.apiKeyUrl;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      links.append(link);
    }
    const variantList = el('div', 'provider-variant-list');
    for (const variant of family.variants) {
      const item = el('article', 'provider-variant-card');
      const itemHead = el('div', 'provider-variant-head');
      itemHead.append(el('strong', '', variant.label), el('span', 'badge', variant.adapter));
      const endpoint = el('code', 'provider-variant-url', variant.baseUrl || t('Custom endpoint'));
      item.append(itemHead, endpoint, el('p', 'provider-variant-summary', providerVariantSummary(variant)));
      if (variant.knownModels?.length) {
        const models = el('div', 'provider-known-models');
        models.append(el('span', 'field-label', t('Known model examples')));
        for (const model of variant.knownModels.slice(0, 6)) models.append(el('code', 'provider-model-chip', model));
        item.append(models);
      }
      const use = button('Use this provider', 'primary', () => chooseVariant(variant.id));
      use.classList.add('provider-use-button');
      item.append(use);
      variantList.append(item);
    }
    main.append(back, hero, links, variantList);
    main.scrollTop = 0;
  };

  const drawList = () => {
    const query = search.value.trim();
    const counts = providerCategoryCounts(query);
    renderCategoryNav(counts);
    const families = searchProviderFamilies(query, selectedCategory);
    resultCount.textContent = t('{count} providers', { count: families.length });
    renderFamilyList(families);
  };

  dialog.addEventListener('cancel', (event) => { event.preventDefault(); closeDialog(); });
  dialog.addEventListener('click', (event) => { if (event.target === dialog) closeDialog(); });
  document.body.append(dialog);
  if (typeof dialog.showModal === 'function') dialog.showModal();
  else dialog.setAttribute('open', '');
  drawList();
  search.focus();
}
function providerRow(ctx, profile, selected) {
  const { settings, markDirty, render } = ctx;
  const row = el('article', `provider-row${selected ? ' is-selected' : ''}`);
  const choice = el('label', 'provider-choice');
  const radio = el('input'); radio.type = 'radio'; radio.name = 'selected-provider'; radio.checked = selected;
  radio.setAttribute('aria-label', t('Use this provider'));
  radio.addEventListener('change', async () => {
    if (!radio.checked) return;
    settings.providers.selectedProfileId = profile.id;
    markDirty();
    await ctx.save(false);
    render();
  });
  choice.append(radio, el('span', 'provider-choice-mark'));
  const icon = el('span', 'provider-row-icon', String(profile.name || profile.adapter || 'P').slice(0, 1).toUpperCase());
  const copy = el('div', 'provider-row-copy');
  const title = el('div', 'provider-row-title');
  title.append(el('h3', '', profile.name), el('span', 'badge', profile.adapter));
  title.append(el('span', 'badge provider-category-badge', providerCategoryText(providerCategoryForProfile(profile))));
  if (selected) title.append(el('span', 'badge provider-selected-badge', t('Selected')));
  const details = el('div', 'provider-row-subtitle');
  details.append(el('span', '', profile.model || t('No model selected')), el('span', 'provider-separator', '·'), el('span', '', profile.baseUrl));
  const source = profileSourceLabel(profile);
  if (source && source !== profile.name) details.append(el('span', 'provider-separator', '·'), el('span', '', source));
  const status = el('div', 'provider-row-status', t('No test run yet.'));
  status.setAttribute('role', 'status');
  status.setAttribute('aria-live', 'polite');
  copy.append(title, details, status);
  const actions = el('div', 'provider-row-actions');
  const testButton = iconAction('Test', 'test', 'secondary', () => testProfile(profile, status, testButton));
  actions.append(testButton);
  actions.append(iconAction('Edit', 'edit', 'secondary', () => openProviderEditor(ctx, profile)));
  actions.append(iconAction('Remove', 'delete', 'danger', async () => {
    if (!confirm(t('Delete provider "{name}"? This only removes the saved provider configuration.', { name: profile.name }))) return;
    settings.providers.profiles = settings.providers.profiles.filter((item) => item.id !== profile.id);
    if (settings.providers.selectedProfileId === profile.id) settings.providers.selectedProfileId = null;
    markDirty();
    await ctx.save(false);
    render();
  }));
  row.append(choice, icon, copy, actions);
  return row;
}

function openProviderEditor(ctx, existing, options = {}) {
  const { settings, markDirty, render } = ctx;
  const isNew = options.isNew ?? !existing;
  const draft = cloneProfile(existing ?? createProviderDraft(settings, options.presetId ?? null));
  if (options.custom && !existing) {
    draft.baseUrl = '';
    draft.modelsUrl = null;
    draft.presetId = null;
  }
  const resolvedPreset = resolveProviderVariant(draft);
  const selectedPreset = resolvedPreset?.variant ?? null;
  const selectedFamily = resolvedPreset?.family ?? null;
  const dialog = el('dialog', 'provider-dialog');
  dialog.setAttribute('aria-labelledby', 'provider-dialog-title');
  const form = el('form', 'provider-editor-form');
  const header = el('header', 'provider-dialog-header');
  header.append(el('h2', '', t(isNew ? 'Add provider' : 'Edit')));
  header.querySelector('h2').id = 'provider-dialog-title';
  const body = el('div', 'provider-dialog-body');
  const error = el('p', 'provider-dialog-error');
  error.setAttribute('role', 'alert');
  const footer = el('footer', 'provider-dialog-footer');
  const feedback = el('div', 'provider-dialog-feedback');
  const testStatus = el('p', 'provider-row-status');
  testStatus.setAttribute('role', 'status');
  testStatus.setAttribute('aria-live', 'polite');
  feedback.append(error, testStatus);
  const modelsStatus = el('small', 'hint model-list-status');
  const modelControlHost = el('div', 'model-control-host');
  let contextInput = null;
  let modelContextById = new Map();
  const applyContextLength = (value) => {
    const length = Number(value);
    if (!Number.isFinite(length) || length <= 0) return false;
    draft.contextLength = Math.floor(length);
    if (contextInput) contextInput.value = String(draft.contextLength);
    return true;
  };
  const contextSuffix = (value) => {
    const length = Number(value);
    return Number.isFinite(length) && length > 0 ? ` · ${t('Context length')}: ${Math.floor(length)}` : '';
  };
  const makeModelInput = (value) => {
    const input = textInput(value ?? '', (next) => { draft.model = next || null; }, 'text', { placeholder: 'Model id' });
    input.classList.add('model-id-input');
    return input;
  };
  let modelInput = makeModelInput(draft.model);
  modelControlHost.append(modelInput);
  const modelActions = el('div', 'model-picker-row');
  const fetchModels = button('Fetch models', 'secondary', async () => {
    fetchModels.disabled = true;
    modelsStatus.textContent = t('Refreshing models…');
    modelsStatus.title = modelsStatus.textContent;
    try {
      await ensureProfilePermission(draft);
      const result = await sendRuntimeMessage({
        type: 'refresh-models-request',
        profile: draft,
        timeoutMs: Math.min(Number(draft.timeoutMs) || 120000, 10000)
      });
      if (!result?.ok) throw new Error(result?.error || t('Model list unavailable'));
      const entries = (result.models ?? []).filter((model) => typeof model?.id === 'string' && model.id.trim());
      modelContextById = new Map(entries.map((model) => [model.id, Number(model.contextLength) || null]));
      const modelIds = [...new Set(entries.map((model) => model.id))];
      const selectedId = modelIds.includes(draft.model) ? draft.model : modelIds[0] ?? null;
      const detectedContextLength = Number(result.contextLength) > 0
        ? Math.floor(Number(result.contextLength))
        : modelContextById.get(selectedId) ?? null;
      applyContextLength(detectedContextLength);
      if (!modelIds.length) {
        modelsStatus.textContent = t('Models: {models}', { models: t('none returned') }) + contextSuffix(detectedContextLength);
        modelsStatus.title = modelsStatus.textContent;
        return;
      }
      if (modelIds.length === 1) {
        draft.model = modelIds[0];
        if (modelInput?.isConnected) modelInput.value = modelIds[0];
        else {
          modelInput = makeModelInput(modelIds[0]);
          modelControlHost.replaceChildren(modelInput);
        }
      } else {
        draft.model = selectedId;
        const modelSelect = selectInput(selectedId, modelIds.map((id) => ({ value: id, label: id, raw: true })), (value) => {
          draft.model = value;
          applyContextLength(modelContextById.get(value));
        });
        modelSelect.classList.add('model-id-select');
        modelControlHost.replaceChildren(modelSelect);
        modelInput = null;
      }
      const modelList = modelIds.join(', ');
      modelsStatus.textContent = t('Models: {models}', { models: modelList }) + contextSuffix(detectedContextLength);
      modelsStatus.title = modelsStatus.textContent;
    } catch (exception) {
      modelsStatus.textContent = t('Model refresh failed: {error}', { error: exception instanceof Error ? exception.message : String(exception) });
      modelsStatus.title = modelsStatus.textContent;
    } finally {
      fetchModels.disabled = false;
    }
  });
  modelActions.append(modelControlHost, fetchModels, modelsStatus);
  const selectKnownModel = (modelId) => {
    draft.model = modelId;
    if (modelInput?.isConnected) modelInput.value = modelId;
    else {
      modelInput = makeModelInput(modelId);
      modelControlHost.replaceChildren(modelInput);
    }
  };
  if (selectedPreset?.knownModels?.length) {
    const suggestions = el('div', 'known-model-suggestions');
    suggestions.append(el('span', 'field-label', t('Known model examples')));
    for (const modelId of selectedPreset.knownModels.slice(0, 6)) {
      const chip = el('button', 'provider-model-chip', modelId);
      chip.type = 'button';
      chip.title = t('Use model {model}', { model: modelId });
      chip.addEventListener('click', () => selectKnownModel(modelId));
      suggestions.append(chip);
    }
    modelActions.append(suggestions);
  }

  const resetModelControl = () => {
    if (!modelInput?.isConnected) {
      modelInput = makeModelInput(draft.model);
      modelControlHost.replaceChildren(modelInput);
    }
    modelsStatus.textContent = '';
    modelsStatus.title = '';
  };
  const baseUrlInput = textInput(draft.baseUrl, (value) => { draft.baseUrl = value; resetModelControl(); }, 'url', { placeholder: ADAPTER_DEFAULT_BASE_URLS[draft.adapter] || ADAPTER_DEFAULT_BASE_URLS.openai });
  baseUrlInput.addEventListener('input', resetModelControl);
  const baseUrlNote = el('small', 'field-hint');
  const updateBaseUrlNote = () => {
    const defaultUrl = ADAPTER_DEFAULT_BASE_URLS[draft.adapter] || ADAPTER_DEFAULT_BASE_URLS.openai;
    baseUrlNote.textContent = selectedFamily
      ? `${t('Catalog endpoint')}: ${selectedPreset?.baseUrl || draft.baseUrl || defaultUrl}`
      : `${t('Default')}: ${defaultUrl}`;
    baseUrlInput.placeholder = selectedPreset?.baseUrl || defaultUrl;
  };
  const baseUrlField = field('Base URL', baseUrlInput, 'API root used for chat requests. Enter the root only, not a full /chat/completions URL.');
  baseUrlField.append(baseUrlNote);
  updateBaseUrlNote();
  const modelsUrlInput = textInput(draft.modelsUrl ?? '', (value) => { draft.modelsUrl = value.trim() || null; }, 'url', { placeholder: t('Optional exact model-list URL') });
  const modelsUrlField = field('Model discovery URL', modelsUrlInput, 'Optional. Use this when the model directory is not at the adapter default /models path.');
  const adapterSelect = selectInput(draft.adapter, adapterOptions, (value) => {
    const previousDefault = ADAPTER_DEFAULT_BASE_URLS[draft.adapter];
    const currentBaseUrl = baseUrlInput.value.trim();
    draft.adapter = value;
    const nextDefault = ADAPTER_DEFAULT_BASE_URLS[value] || ADAPTER_DEFAULT_BASE_URLS.openai;
    if (!currentBaseUrl || currentBaseUrl === previousDefault) {
      draft.baseUrl = nextDefault;
      baseUrlInput.value = nextDefault;
    }
    resetModelControl();
    updateBaseUrlNote();
  });
  const modelField = field('Model id', modelActions, 'The exact model identifier sent to this provider.');
  modelField.classList.add('span-two');
  const sourceCopy = el('div', 'provider-source-copy');
  if (selectedFamily) {
    const sourceTitle = el('div', 'provider-catalog-title');
    sourceTitle.append(
      el('strong', '', selectedFamily.name),
      el('span', 'badge provider-category-badge', providerCategoryText(selectedFamily.category)),
      el('span', 'badge', selectedPreset?.adapter || draft.adapter)
    );
    sourceCopy.append(
      sourceTitle,
      el('p', 'hint', selectedFamily.description),
      el('small', 'provider-source-variant', selectedPreset?.label || draft.baseUrl)
    );
  } else {
    sourceCopy.append(
      el('strong', '', t('Custom endpoint')),
      el('p', 'hint', t('This profile is not tied to a catalog entry. All connection fields remain editable.'))
    );
  }
  const sourceSection = el('section', 'form-section provider-source-section');
  sourceSection.append(el('h3', '', t('Provider source')), sourceCopy);
  const connection = formSection(
    'Connection',
    'Identify the endpoint and the exact model that should answer translation requests.',
    controlGrid(
      'two',
      field('Profile name', textInput(draft.name, (value) => { draft.name = value; })),
      field('Role', selectInput(draft.role, roleOptions, (value) => { draft.role = value; })),
      field('Adapter', adapterSelect),
      baseUrlField,
      modelsUrlField,
      modelField,
      field('API key', textInput(draft.apiKey ?? '', (value) => { draft.apiKey = value || null; }, 'password', { autocomplete: 'off', spellcheck: 'false' }), 'Leave empty for local servers that do not require authentication.')
    ),
    el('small', 'key-warning', t('Warning: API keys are not encrypted at rest. Export omits them unless explicitly selected.'))
  );

  contextInput = numberInput(draft.contextLength, (value) => { draft.contextLength = value ?? DEFAULT_CONTEXT_LENGTH; }, { min: '1', step: '1' });
  const generation = formSection(
    'Generation',
    'Values that affect output size, batching and sampling behavior.',
    controlGrid(
      'three',
      field('Context length', contextInput),
      field('Max tokens per response', numberInput(draft.maxTokens, (value) => { draft.maxTokens = value; }, { min: '0', step: '1' })),
      field('Temperature', numberInput(draft.temperature, (value) => { draft.temperature = value; }, { min: '0', step: '0.1' })),
      field('Batch size', numberInput(draft.batchSize, (value) => { draft.batchSize = value ?? 8; }, { min: '1', step: '1' }), 'Page segments merged into one marker-delimited request.'),
      field('Max in-flight', numberInput(draft.maxInFlight, (value) => { draft.maxInFlight = value ?? 1; }, { min: '1', step: '1' })),
      check('Stream responses', draft.streaming, (value) => { draft.streaming = value; }, 'Show completed batches as soon as the provider returns them.')
    )
  );

  const thinking = formSection(
    'Thinking controls',
    'Thinking controls are provider-specific. Disable them when you want the shortest and most predictable translation responses.',
    controlGrid(
      'two',
      field('Thinking mode', selectInput(draft.reasoning?.mode ?? 'off', ['off', 'default', 'custom'].map((value) => ({ value, label: THINKING_MODE_LABELS[value] ?? value })), (value) => { draft.reasoning.mode = value; }), 'Off sends the most direct request. Custom uses the effort level below.'),
      field('Thinking effort', selectInput(draft.reasoning?.effort ?? '', [{ value: '', label: 'Not set' }, ...['off', 'low', 'medium', 'high', 'max'].map((value) => ({ value, label: THINKING_EFFORT_LABELS[value] ?? value }))], (value) => { draft.reasoning.effort = value || null; }), 'Used only when Thinking mode is set to Custom.')
    )
  );

  const reliability = formSection(
    'Reliability',
    'Timeouts and retry counts apply to each provider request.',
    controlGrid(
      'two',
      field('Timeout (ms)', numberInput(draft.timeoutMs, (value) => { draft.timeoutMs = value ?? 120000; }, { min: '1000', step: '1000' })),
      field('Retries', numberInput(draft.retries, (value) => { draft.retries = value ?? 0; }, { min: '0', step: '1' }))
    )
  );

  const requestOverrides = el('details', 'advanced');
  requestOverrides.append(el('summary', '', t('Request overrides')));
  requestOverrides.append(formSection(
    'Provider request overrides',
    'Leave these values unchanged unless the endpoint needs a provider-specific request body or format constraint.',
    controlGrid(
      'two',
      field('Structured output', selectInput(draft.structuredOutput ?? 'auto', STRUCTURED_OUTPUT_MODES.map((value) => ({ value, label: STRUCTURED_OUTPUT_LABELS[value] ?? value })), (value) => { draft.structuredOutput = value; }), 'Marker batch requests always use prompt-only output. This remains available for compatible custom templates and provider probes.'),
      field('Raw request JSON', textArea(draft.rawRequestJson ?? '', (value) => { draft.rawRequestJson = value || null; }, { rows: '4', spellcheck: 'false' }), 'Merged into the request body. Invalid JSON is ignored.')
    )
  ));

  let dialogClosing = false;
  const closeDialog = () => {
    if (dialogClosing) return;
    dialogClosing = true;
    try {
      if (dialog.open) dialog.close();
    } catch {
      // Edge can reject close() if the modal state changed while saving.
    }
    dialog.remove();
  };
  const cancel = button('Cancel', 'secondary', closeDialog);
  const test = button('Test', 'secondary', async () => {
    error.textContent = '';
    testStatus.textContent = '';
    testStatus.className = 'provider-row-status';
    await testProfile(cloneProfile(draft), testStatus, test);
  });
  const save = button('Save changes', 'primary', async () => {
    error.textContent = '';
    if (!draft.name.trim()) { error.textContent = t('Profile name is required.'); return; }
    if (!draft.baseUrl.trim()) { error.textContent = t('Base URL is required.'); return; }
    if (draft.modelsUrl && !hostPatternForUrl(draft.modelsUrl)) { error.textContent = t('Model discovery URL must be a valid HTTP(S) URL.'); return; }
    save.disabled = true;
    cancel.disabled = true;
    const previousProfiles = cloneProfile(settings.providers.profiles);
    const previousSelectedId = settings.providers.selectedProfileId;
    const shouldProbe = settings.providers.autoProbeOnSave;
    try {
      if (isNew) settings.providers.profiles.push(draft);
      else settings.providers.profiles = settings.providers.profiles.map((profile) => profile.id === draft.id ? draft : profile);
      if (!settings.providers.selectedProfileId && settings.providers.profiles.length === 1) settings.providers.selectedProfileId = draft.id;
      markDirty();
      const saved = await ctx.save(false);
      if (!saved) {
        settings.providers.profiles = previousProfiles;
        settings.providers.selectedProfileId = previousSelectedId;
        throw new Error(t('Save failed: {error}', { error: t('unknown') }));
      }
      closeDialog();
      render();
      if (shouldProbe) {
        const probeProfile = cloneProfile(draft);
        // Probe after the UI has closed so an unreachable endpoint can never
        // make Save changes appear unresponsive.
        void Promise.resolve()
          .then(() => sendRuntimeMessage({ type: 'probe-profile-request', profile: probeProfile }))
          .catch(() => {});
      }
    } catch (exception) {
      error.textContent = exception instanceof Error ? exception.message : String(exception);
    } finally {
      save.disabled = false;
      cancel.disabled = false;
    }
  });
  footer.append(feedback, test, cancel, save);
  body.append(sourceSection, connection, generation, thinking, reliability, requestOverrides);
  form.append(header, body, footer);
  dialog.append(form);
  dialog.addEventListener('cancel', (event) => { event.preventDefault(); closeDialog(); });
  dialog.addEventListener('click', (event) => { if (event.target === dialog) closeDialog(); });
  document.body.append(dialog);
  if (typeof dialog.showModal === 'function') dialog.showModal();
  else dialog.setAttribute('open', '');
  modelInput.focus();
}

async function testProfile(profile, status, testButton) {
  status.textContent = t('Testing endpoint…');
  status.className = 'provider-row-status is-busy';
  testButton.disabled = true;
  try {
    await ensureProfilePermission(profile);
    const result = await sendRuntimeMessage({ type: 'test-connection-request', profile });
    if (!result?.ok) throw new Error(result?.error || t('Connection failed'));
    const throughput = result.tokensPerSecond
      ? t('{rate} tok/s', { rate: Math.round(result.tokensPerSecond) })
      : t('tokens/sec unavailable');
    status.textContent = t('Connected · {latency} ms · {throughput}', { latency: result.latencyMs ?? '—', throughput });
    status.className = 'provider-row-status is-success';
  } catch (error) {
    status.textContent = t('Connection failed: {error}', { error: error instanceof Error ? error.message : String(error) });
    status.className = 'provider-row-status is-error';
  } finally {
    testButton.disabled = false;
  }
}



