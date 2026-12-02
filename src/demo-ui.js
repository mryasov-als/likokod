const controls = document.querySelector('.controls');
const keyInput = document.querySelector('#avatar-key');
const kindInput = document.querySelector('#kind');
const characterInput = document.querySelector('#character');
const paletteName = document.querySelector('#palette-name');
const previewImage = document.querySelector('#avatar');
const previewTitle = document.querySelector('#preview-title');
const avatarName = document.querySelector('#avatar-name');
const gallery = document.querySelector('#gallery');
const galleryCount = document.querySelector('#gallery-count');
const toggleCatalog = document.querySelector('#toggle-catalog');
const catalogQuery = document.querySelector('#catalog-query');
const catalogKind = document.querySelector('#catalog-kind');
const activity = document.querySelector('#activity');
const copyButton = document.querySelector('#copy-svg');
const copyIcon = copyButton.querySelector('use');
const exportStatus = document.querySelector('#export-status');
const sourceDialog = document.querySelector('#source-dialog');
const sourceCode = document.querySelector('#source-code');

const families = listFamilies();
const charactersByFamily = new Map(families.map(({ id }) => [id, listCharacters(id)]));
const russianPlural = new Intl.PluralRules('ru');
const characterNouns = { one: 'персонаж', few: 'персонажа', many: 'персонажей', other: 'персонажа' };
const galleryHighlights = {
  animal: 'lion', robot: 'tripleEye', wonder: 'rainbow', dino: 'spinosaurus',
  sea: 'stingray', food: 'pizza', space: 'saturn', plant: 'cactus',
  bug: 'dragonfly', object: 'teapot', vehicle: 'airship', music: 'saxophone'
};
const firstGalleryKey = 'витрина';
let galleryKey = firstGalleryKey;
let isCatalogOpen = false;
let currentAvatar;
let exportTimer;

function readSettings() {
  return {
    seed: keyInput.value,
    kind: kindInput.value,
    character: characterInput.value,
    mood: controls.elements.mood.value,
    palette: controls.elements.palette.value,
    frame: controls.elements.frame.value
  };
}

function toImageUrl(svg) {
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
}

function randomKey() {
  const values = crypto.getRandomValues(new Uint32Array(2));
  return Array.from(values, value => value.toString(36).padStart(7, '0')).join('-');
}

function markActiveGalleryItem() {
  for (const button of gallery.querySelectorAll('.gallery-card')) {
    const isSelected = button.dataset.seed === keyInput.value && button.dataset.character === currentAvatar.character;
    button.toggleAttribute('data-active', isSelected);
    button.setAttribute('aria-pressed', String(isSelected));
  }
}

function renderCurrent() {
  const settings = readSettings();
  currentAvatar = createAvatar(settings);
  previewImage.src = toImageUrl(currentAvatar.svg);
  previewImage.alt = currentAvatar.name;
  avatarName.textContent = currentAvatar.name;
  paletteName.textContent = document.getElementById('palette-' + settings.palette).labels[0].dataset.name;
  markActiveGalleryItem();
}

function setCharacterOptions() {
  const previous = characterInput.value;
  const kind = kindInput.value;
  const options = [new Option('Случайный', 'auto')];
  if (kind === 'auto') {
    for (const { id: family, name } of families) {
      const group = document.createElement('optgroup');
      group.label = name;
      for (const entry of charactersByFamily.get(family)) group.append(new Option(entry.name, entry.id));
      options.push(group);
    }
  } else {
    for (const entry of charactersByFamily.get(kind)) options.push(new Option(entry.name, entry.id));
  }
  characterInput.replaceChildren(...options);
  if (Array.from(characterInput.options).some(option => option.value === previous)) characterInput.value = previous;
}

function pickGalleryEntries(kind) {
  if (kind !== 'auto') {
    const entries = charactersByFamily.get(kind);
    const random = randomStream(galleryKey, 'подборка/' + kind);
    const offset = random(entries.length);
    return Array.from({ length: Math.min(12, entries.length) }, (_, i) => entries[(offset + i) % entries.length]);
  }
  return families.map(({ id }) => {
    const entries = charactersByFamily.get(id);
    if (galleryKey === firstGalleryKey) return entries.find(entry => entry.id === galleryHighlights[id]) ?? entries[0];
    const random = randomStream(galleryKey, 'подборка/' + id);
    return entries[random(entries.length)];
  });
}

function buildGalleryGrid(entries, settings) {
  const grid = document.createElement('div');
  grid.className = 'gallery-grid';
  const cards = entries.map(entry => {
    const seed = galleryKey + '-' + entry.id;
    const example = createAvatar({ ...settings, kind: entry.kind, seed, character: entry.id });
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'gallery-card';
    button.dataset.seed = seed;
    button.dataset.character = entry.id;
    button.dataset.kind = entry.kind;
    const image = new Image(256, 256);
    image.alt = '';
    image.dataset.frame = settings.frame;
    image.decoding = 'async';
    image.loading = 'lazy';
    image.src = toImageUrl(example.svg);
    const name = document.createElement('span');
    name.textContent = example.name;
    button.append(image, name);
    return button;
  });
  grid.append(...cards);
  return grid;
}

function renderGallery() {
  const settings = readSettings();
  if (isCatalogOpen) {
    const query = normalizeCatalogText(catalogQuery.value).match(/\S+/g) ?? [];
    const groups = families.flatMap(({ id, name }) => {
      if (catalogKind.value !== 'auto' && id !== catalogKind.value) return [];
      const entries = charactersByFamily.get(id).filter(entry => {
        const searchable = normalizeCatalogText([entry.name, entry.id, name].join(' '));
        return query.every(term => searchable.includes(term));
      });
      if (entries.length === 0) return [];
      const group = document.createElement('section');
      group.className = 'gallery-family';
      const heading = document.createElement('h3');
      heading.textContent = name;
      group.append(heading, buildGalleryGrid(entries, settings));
      return [group];
    });
    if (groups.length === 0) {
      const empty = document.createElement('p');
      empty.className = 'gallery-empty';
      empty.textContent = 'Персонажи не найдены. Попробуйте другое название или семейство.';
      groups.push(empty);
    }
    gallery.replaceChildren(...groups);
  } else {
    gallery.replaceChildren(buildGalleryGrid(pickGalleryEntries(settings.kind), settings));
  }
  const count = gallery.querySelectorAll('.gallery-card').length;
  galleryCount.textContent = count + ' ' + characterNouns[russianPlural.select(count)];
  markActiveGalleryItem();
}

function normalizeCatalogText(value) {
  return value.normalize().toLocaleLowerCase('ru').replaceAll('ё', 'е');
}

function hasCatalogFilters() {
  return catalogQuery.value.trim() !== '' || catalogKind.value !== 'auto';
}

function setCatalogOpen(open) {
  isCatalogOpen = open;
  toggleCatalog.textContent = open && !hasCatalogFilters() ? 'К подборке' : 'Весь каталог';
  renderGallery();
}

function saveFile(blob, filename) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 30000);
}

function avatarFilename({ character, svg }, extension) {
  const drawingHash = hash(svg).toString(36);
  return 'likokod-' + character + '-' + drawingHash + '.' + extension;
}

async function downloadPng() {
  const avatar = currentAvatar;
  try {
    const image = new Image();
    image.src = toImageUrl(avatar.svg);
    await image.decode();

    const canvas = document.createElement('canvas');
    canvas.width = image.naturalWidth;
    canvas.height = image.naturalHeight;
    const context = canvas.getContext('2d');
    if (!context) throw new Error('Контекст рисования недоступен');
    context.drawImage(image, 0, 0);

    const png = await new Promise(resolve => canvas.toBlob(resolve, 'image/png'));
    if (!png) throw new Error('Не удалось сформировать PNG');
    saveFile(png, avatarFilename(avatar, 'png'));
  } catch {
    reportExport('Не удалось создать PNG. Попробуйте ещё раз.');
  }
}

function legacyCopy(text) {
  const previousFocus = document.activeElement;
  const field = document.createElement('textarea');
  field.value = text;
  field.readOnly = true;
  field.style.cssText = 'position:fixed;inset:0 auto auto 0;opacity:0;pointer-events:none';
  document.body.append(field);
  field.select();
  try {
    return document.execCommand('copy');
  } catch {
    return false;
  } finally {
    field.remove();
    previousFocus?.focus({ preventScroll: true });
  }
}

function reportExport(message, copied = false) {
  clearTimeout(exportTimer);
  copyButton.toggleAttribute('data-copied', copied);
  copyIcon.setAttribute('href', copied ? '#i-check' : '#i-copy');
  exportStatus.textContent = exportStatus.textContent === message ? message + '\u00a0' : message;
  exportTimer = setTimeout(() => {
    delete copyButton.dataset.copied;
    copyIcon.setAttribute('href', '#i-copy');
    exportStatus.textContent = '';
  }, 2000);
}

async function copySvg() {
  const svg = currentAvatar.svg;
  try {
    await navigator.clipboard.writeText(svg);
    reportExport('SVG скопирован', true);
  } catch {
    if (legacyCopy(svg)) {
      reportExport('SVG скопирован', true);
      return;
    }
    sourceCode.value = svg;
    if (!sourceDialog.open) sourceDialog.showModal();
    sourceCode.focus();
    sourceCode.select();
  }
}

controls.addEventListener('submit', event => event.preventDefault());
controls.addEventListener('change', event => {
  if (event.target === keyInput) return;
  if (event.target === kindInput) setCharacterOptions();
  renderCurrent();
  if (event.target !== characterInput) renderGallery();
  activity.textContent = 'Выбран персонаж: ' + currentAvatar.name;
});
keyInput.addEventListener('input', renderCurrent);

function shuffleAvatar() {
  keyInput.value = randomKey();
  renderCurrent();
  activity.textContent = 'Новый ключ. Персонаж: ' + currentAvatar.name;
}

document.querySelector('#shuffle').addEventListener('click', shuffleAvatar);
document.querySelector('#shuffle-mobile').addEventListener('click', shuffleAvatar);
document.querySelector('#refresh-gallery').addEventListener('click', () => {
  galleryKey = randomKey();
  renderGallery();
  activity.textContent = activity.textContent === 'Галерея обновлена' ? 'Показаны новые варианты' : 'Галерея обновлена';
});
toggleCatalog.addEventListener('click', () => {
  const filtered = hasCatalogFilters();
  if (filtered) {
    catalogKind.value = 'auto';
    catalogQuery.value = '';
  }
  setCatalogOpen(filtered || !isCatalogOpen);
});
catalogQuery.addEventListener('input', () => setCatalogOpen(true));
catalogKind.addEventListener('change', () => setCatalogOpen(true));
gallery.addEventListener('click', event => {
  const card = event.target.closest('.gallery-card');
  if (!card) return;
  if (kindInput.value !== 'auto' && kindInput.value !== card.dataset.kind) {
    kindInput.value = 'auto';
    setCharacterOptions();
  }
  characterInput.value = card.dataset.character;
  keyInput.value = card.dataset.seed;
  renderCurrent();
  activity.textContent = 'Выбран персонаж: ' + currentAvatar.name;
  previewTitle.focus({ preventScroll: true });
  previewTitle.closest('.preview').scrollIntoView({ block: 'nearest' });
});

copyButton.addEventListener('click', copySvg);
document.querySelector('#download-svg').addEventListener('click', () => {
  const file = new Blob([currentAvatar.svg], { type: 'image/svg+xml;charset=utf-8' });
  saveFile(file, avatarFilename(currentAvatar, 'svg'));
});
document.querySelector('#download-png').addEventListener('click', downloadPng);
document.querySelector('#download-module').addEventListener('click', () => {
  const fullSource = document.querySelector('#demo-module').textContent;
  const generator = fullSource.split('\n// --- Демо ---\n', 1)[0].trim();
  const file = new Blob([generator + '\n'], { type: 'text/javascript;charset=utf-8' });
  saveFile(file, 'likokod.mjs');
});

for (const { id, name } of families) {
  kindInput.append(new Option(name, id));
  catalogKind.append(new Option(name, id));
}
setCharacterOptions();
renderCurrent();
renderGallery();
