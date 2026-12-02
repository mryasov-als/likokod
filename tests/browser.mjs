import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { mkdtemp, readFile, readdir, rmdir, unlink, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, sep } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import puppeteer from 'puppeteer-core';
import { createAvatar, generateAvatar, listCharacters } from '../likokod.mjs';

const demo = new URL('../index.html', import.meta.url);
const classicScript = new URL('../likokod.js', import.meta.url);
assert.ok(existsSync(demo), 'Должен существовать автономный HTML-файл');
assert.ok(existsSync(classicScript), 'Должна существовать сборка для обычного тега script');

const featurePrefix = '--disable-features=';
const required = ['AutofillAiWalletPrivatePasses', 'AutofillAmbientAutofill'];
const executablePath = process.env.LIKOKOD_CHROME_PATH ?? (process.platform === 'win32' ?
  'C:/Program Files/Google/Chrome/Application/chrome.exe' : '');
assert.ok(executablePath && existsSync(executablePath), 'Укажите путь к Chrome в LIKOKOD_CHROME_PATH');
const launchOptions = {
  executablePath,
  headless: true,
  args: [featurePrefix + required.join(',')]
};
const filters = args => args.filter(arg => arg.startsWith(featurePrefix));
const plannedFlags = filters(puppeteer.defaultArgs({ ...launchOptions, args: [...launchOptions.args] }));
const defaultFlags = filters(puppeteer.defaultArgs({ headless: true }));
const disabled = flags => flags.flatMap(arg => arg.slice(featurePrefix.length).split(','));
assert.equal(plannedFlags.length, 1);
assert.ok([...required, ...disabled(defaultFlags)].every(feature => disabled(plannedFlags).includes(feature)));
console.log('Параметр запуска Chromium:', plannedFlags[0]);
const browser = await puppeteer.launch(launchOptions);

const downloadDirectory = await mkdtemp(join(tmpdir(), 'likokod-browser-'));
const downloads = pathToFileURL(downloadDirectory + sep);

try {
  assert.deepEqual(filters(browser.process().spawnargs), plannedFlags);
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 1000, deviceScaleFactor: 1 });
  await page.setOfflineMode(true);
  const errors = [];
  const remoteRequests = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
  page.on('request', request => { if (request.url().startsWith('http')) remoteRequests.push(request.url()); });
  await page.evaluateOnNewDocument(() => {
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText: async text => { globalThis.copiedSvg = text; } }
    });
  });
  const waitForArt = () => page.waitForFunction(() => {
    const image = document.getElementById('avatar');
    return image?.complete && image.naturalWidth === 256;
  }, { timeout: 4000 });
  async function readSvg() {
    return page.$eval('#avatar', image => decodeURIComponent(image.src.split(',', 2)[1]));
  }

  await page.goto(demo.href);
  await waitForArt();
  await page.evaluate(() => document.fonts.ready.then(() => true));
  assert.match(await page.title(), /Ликокод/);
  assert.equal(await page.$eval('#download-png', button => button.textContent.trim()), 'Скачать PNG');
  assert.equal(await page.$eval('#kind option[value="wonder"]', option => option.textContent), 'Чудеса');
  assert.equal(await page.$$eval('#kind option', options => options.length), 13);
  const initial = await readSvg();
  const originalKey = await page.$eval('#avatar-key', input => input.value);
  assert.equal(initial, generateAvatar({ seed: originalKey }));
  const parsed = await page.evaluate(svg => {
    const doc = new DOMParser().parseFromString(svg, 'image/svg+xml');
    return { root: doc.documentElement.localName, title: doc.querySelector('title')?.textContent };
  }, initial);
  assert.equal(parsed.root, 'svg');
  assert.equal(parsed.title, await page.$eval('#avatar-name', node => node.textContent));

  const form = async (name, value) => page.click('label[for="' +
    await page.$eval('input[name="' + name + '"][value="' + value + '"]', node => node.id) + '"]');
  await page.select('#kind', 'robot');
  assert.equal(await page.$$eval('#character option', options => options.length), 21);
  await page.select('#character', 'retro');
  await page.select('#mood', 'wink');
  await form('palette', 'graphite');
  await form('frame', 'transparent');
  const editedKey = 'пользователь-42';
  await page.$eval('#avatar-key', (input, seed) => {
    input.value = seed;
    input.dispatchEvent(new Event('input', { bubbles: true }));
  }, editedKey);
  await waitForArt();
  const settings = { seed: editedKey, kind: 'robot', character: 'retro', mood: 'wink', palette: 'graphite', frame: 'transparent' };
  assert.equal(await readSvg(), generateAvatar(settings));

  await page.click('#copy-svg');
  assert.equal(await page.evaluate(() => globalThis.copiedSvg), generateAvatar(settings));
  assert.match(await page.$eval('#export-status', node => node.textContent), /скопирован/i);
  await page.evaluate(() => {
    navigator.clipboard.writeText = async () => { throw new Error('denied'); };
    document.execCommand = () => false;
  });
  await page.click('#copy-svg');
  await page.waitForSelector('#source-dialog[open]');
  assert.equal(await page.$eval('#source-code', textarea => textarea.value), generateAvatar(settings));
  assert.equal(await page.$eval('#source-code', textarea => textarea.selectionEnd), generateAvatar(settings).length);
  await page.keyboard.press('Escape');
  assert.equal(await page.$eval('#source-dialog', dialog => dialog.open), false);

  const session = await page.createCDPSession();
  await session.send('Browser.setDownloadBehavior', {
    behavior: 'allowAndName', downloadPath: fileURLToPath(downloads), eventsEnabled: true
  });
  async function download(button) {
    let guid;
    let filename;
    let timer;
    const onStart = event => ({ guid, filename } = { guid: event.guid, filename: event.suggestedFilename });
    const finished = new Promise((resolve, reject) => {
      timer = setTimeout(() => reject(new Error('Тайм-аут при скачивании')), 6000);
      session.on('Browser.downloadProgress', function progress(event) {
        if (event.guid !== guid || event.state === 'inProgress') return;
        session.off('Browser.downloadProgress', progress);
        clearTimeout(timer);
        if (event.state === 'canceled') reject(new Error('Скачивание отменено'));
        else resolve({ guid, filename });
      });
    });
    session.once('Browser.downloadWillBegin', onStart);
    await page.click(button);
    const file = await finished;
    assert.ok((await readdir(downloads)).includes(file.guid));
    return { filename: file.filename, bytes: await readFile(new URL(file.guid, downloads)) };
  }
  const svgDownload = await download('#download-svg');
  assert.match(svgDownload.filename, /^likokod-.*\.svg$/);
  const svgText = svgDownload.bytes.toString('utf8');
  assert.equal(svgText, generateAvatar(settings));

  const pngDownload = await download('#download-png');
  assert.equal(pngDownload.filename, svgDownload.filename.replace(/\.svg$/, '.png'));
  assert.deepEqual(pngDownload.bytes.subarray(0, 8), Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]));
  assert.equal(pngDownload.bytes.readUInt32BE(16), 256);
  assert.equal(pngDownload.bytes.readUInt32BE(20), 256);
  const raster = await page.evaluate(async (png, svg) => {
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = 256;
    const context = canvas.getContext('2d');
    async function pixels(source) {
      const image = new Image();
      image.src = source;
      await image.decode();
      context.clearRect(0, 0, 256, 256);
      context.drawImage(image, 0, 0);
      return context.getImageData(0, 0, 256, 256).data;
    }
    const pngPixels = await pixels('data:image/png;base64,' + png);
    const svgPixels = await pixels('data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg));
    let matchingAlpha = true;
    let colorDelta = 0;
    for (let offset = 0; offset < pngPixels.length; offset += 4) {
      const alpha = pngPixels[offset + 3];
      matchingAlpha &&= alpha === svgPixels[offset + 3];
      for (let channel = 0; channel < 3; channel++) {
        const difference = Math.abs(pngPixels[offset + channel] - svgPixels[offset + channel]);
        colorDelta = Math.max(colorDelta, difference * alpha / 255);
      }
    }
    return {
      matchingAlpha,
      colorDelta,
      cornerAlpha: pngPixels[3],
      centerAlpha: pngPixels[(128 * 256 + 128) * 4 + 3]
    };
  }, pngDownload.bytes.toString('base64'), svgText);
  assert.equal(raster.matchingAlpha, true);
  // Повторное декодирование PNG может округлить канал цвета на один шаг.
  assert.ok(raster.colorDelta <= 1, 'PNG сохраняет цвета аватарки');
  assert.equal(raster.cornerAlpha, 0);
  assert.equal(raster.centerAlpha, 255);

  await page.click('#shuffle');
  const shuffledKey = await page.$eval('#avatar-key', input => input.value);
  assert.notEqual(shuffledKey, editedKey);
  assert.equal(await readSvg(), generateAvatar({ ...settings, seed: shuffledKey }));

  const readGallery = () => page.$$eval('#gallery button', nodes =>
    nodes.map(node => ({ seed: node.dataset.seed, character: node.dataset.character })));
  const keys = await readGallery();
  assert.equal(new Set(keys.map(item => item.character)).size, 12);
  await page.click('#refresh-gallery');
  assert.notDeepEqual(await readGallery(), keys);
  const [first] = await readGallery();
  await page.click('#gallery button');
  await waitForArt();
  assert.equal(await readSvg(), generateAvatar({ ...settings, ...first }));
  assert.equal(await page.$eval('#character', select => select.value), first.character);
  assert.equal(await page.$eval('#gallery button', button => button.getAttribute('aria-pressed')), 'true');

  await page.select('#kind', 'wonder');
  assert.equal(await page.$$eval('#character option', options => options.length), 15);
  assert.equal(await page.$eval('#character', select => select.value), 'auto');
  await page.select('#kind', 'auto');
  assert.equal((await readGallery()).length, 12);
  await page.click('#toggle-catalog');
  const all = await readGallery();
  assert.equal(new Set(all.map(item => item.character)).size, 222);
  assert.equal(await page.$$eval('#gallery h3', headings => headings.length), 12);
  await page.select('#catalog-kind', 'wonder');
  const wonders = await readGallery();
  assert.equal(wonders.length, 14);
  assert.deepEqual(wonders.slice(0, 4).map(item => item.character), ['cloud', 'sprout', 'comet', 'ember']);
  await page.select('#catalog-kind', 'auto');
  const search = value => page.$eval('#catalog-query', (input, query) => {
    input.value = query;
    input.dispatchEvent(new Event('input', { bubbles: true }));
  }, value);
  await search('ЕЖ');
  assert.ok((await readGallery()).some(entry => entry.character === 'hedgehog'));
  await search('саксофон');
  assert.deepEqual((await readGallery()).map(entry => entry.character), ['saxophone']);
  await page.select('#catalog-kind', 'food');
  assert.equal((await readGallery()).length, 0);
  assert.match(await page.$eval('.gallery-empty', node => node.textContent), /не найдены/);
  assert.equal(await page.$eval('#toggle-catalog', button => button.textContent), 'Весь каталог');
  await page.click('#toggle-catalog');
  assert.equal(await page.$eval('#catalog-query', input => input.value), '');
  assert.equal(await page.$eval('#catalog-kind', select => select.value), 'auto');
  assert.equal((await readGallery()).length, 222);
  assert.equal(await page.$eval('#toggle-catalog', button => button.textContent), 'К подборке');
  await page.select('#kind', 'dino');
  const crossFamily = await page.$eval('#gallery [data-character="taco"]', button => button.dataset.seed);
  await page.click('#gallery [data-character="taco"]');
  await waitForArt();
  assert.equal(await page.$eval('#kind', select => select.value), 'auto');
  assert.equal(await readSvg(), generateAvatar({ ...settings, seed: crossFamily, kind: 'auto', character: 'taco' }));
  await page.click('#toggle-catalog');
  assert.equal((await readGallery()).length, 12);

  await page.click('a[href="#integration"]');
  assert.equal(await page.evaluate(() => location.hash), '#integration');
  const module = await download('#download-module');
  assert.equal(module.filename, 'likokod.mjs');
  const moduleSource = module.bytes.toString('utf8');
  assert.equal(moduleSource.trim(), (await readFile(new URL('../likokod.mjs', import.meta.url), 'utf8')).trim());
  const browserApiPng = await page.evaluate(async source => {
    const moduleUrl = URL.createObjectURL(new Blob([source], { type: 'text/javascript' }));
    try {
      const { generateAvatarPng } = await import(moduleUrl);
      const png = await generateAvatarPng({ seed: 'profile-42', character: 'triceratops', size: 384, frame: 'transparent' });
      const image = await createImageBitmap(png);
      const canvas = document.createElement('canvas');
      canvas.width = image.width;
      canvas.height = image.height;
      const context = canvas.getContext('2d');
      context.drawImage(image, 0, 0);
      image.close();
      return {
        type: png.type,
        width: canvas.width,
        height: canvas.height,
        cornerAlpha: context.getImageData(0, 0, 1, 1).data[3],
        centerAlpha: context.getImageData(192, 192, 1, 1).data[3]
      };
    } finally {
      URL.revokeObjectURL(moduleUrl);
    }
  }, moduleSource);
  assert.deepEqual(browserApiPng, { type: 'image/png', width: 384, height: 384, cornerAlpha: 0, centerAlpha: 255 });

  const classicPage = await browser.newPage();
  await classicPage.setOfflineMode(true);
  const classicOptions = { seed: 'classic-user-42', character: 'toucan', frame: 'transparent', size: 192 };
  const moduleExports = await import('../likokod.mjs');
  for (const [index, policy] of ['', "img-src 'self' data:", "img-src 'self' blob:"].entries()) {
    const classicFixture = new URL('classic-' + index + '.html', downloads);
    const policyTag = policy ? '<meta http-equiv="Content-Security-Policy" content="' + policy + '">' : '';
    await writeFile(classicFixture, '<!doctype html><meta charset="utf-8">' + policyTag +
      '<script src="' + classicScript.href + '"></script>');
    await classicPage.goto(classicFixture.href);
    const classicResult = await classicPage.evaluate(async options => {
      const { Likokod } = window;
      const png = await Likokod.generateAvatarPng(options);
      const header = new DataView(await png.arrayBuffer());
      return {
        names: Object.keys(Likokod).sort(),
        svg: Likokod.generateAvatar(options),
        png: { type: png.type, width: header.getUint32(16), height: header.getUint32(20) }
      };
    }, classicOptions).catch(cause => {
      throw new Error('Не удалось получить PNG при политике ' + (policy || 'по умолчанию'), { cause });
    });
    assert.deepEqual(classicResult.names, Object.keys(moduleExports).sort());
    assert.equal(classicResult.svg, generateAvatar(classicOptions));
    assert.deepEqual(classicResult.png, { type: 'image/png', width: 192, height: 192 }, policy);
  }
  await classicPage.close();

  // Проверяем валидную геометрию, прогоняя все варианты через SVG-парсер и декодер Chrome.
  const variants = listCharacters().flatMap(({ id: character }, seed) =>
    ['smile', 'wink', 'sleepy', 'surprised', 'grumpy'].map((mood, index) => {
      const frame = ['circle', 'square', 'rounded', 'transparent'][index % 4];
      return { character, mood, frame, svg: createAvatar({ seed, character, frame, mood }).svg };
    })
  );
  const badDrawings = await page.evaluate(async samples => {
    const parser = new DOMParser();
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = 128;
    const context = canvas.getContext('2d', { willReadFrequently: true });
    const valid = await Promise.all(samples.map(async ({ svg }) => {
      const doc = parser.parseFromString(svg, 'image/svg+xml');
      const image = new Image();
      image.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
      await image.decode();
      if (doc.documentElement.localName !== 'svg' || image.naturalWidth !== 256 || /undefined|NaN/.test(svg)) return false;
      if (!doc.querySelector('[data-layer="background"] > circle:first-child')) return true;
      context.clearRect(0, 0, 128, 128);
      context.drawImage(image, 0, 0, 128, 128);
      const pixels = context.getImageData(0, 0, 128, 128).data;
      for (let y = 0; y < 128; y++) {
        for (let x = 0; x < 128; x++) {
          const outside = (x - 63.5) ** 2 + (y - 63.5) ** 2 > 65 ** 2;
          if (outside && pixels[(y * 128 + x) * 4 + 3] > 1) return false;
        }
      }
      return true;
    }));
    return samples.flatMap(({ character, mood, frame }, index) => valid[index] ? [] : [character + '/' + mood + '/' + frame]);
  }, variants);
  assert.deepEqual(badDrawings, []);
  assert.deepEqual(remoteRequests, []);
  assert.deepEqual(errors, []);

  for (const width of [390, 320, 768, 820, 1024]) {
    await page.setViewport({ width, height: 844, isMobile: width < 500, deviceScaleFactor: 1, hasTouch: width < 500 });
    await page.goto(demo.href);
    await waitForArt();
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width, 'Вся страница помещается по ширине ' + width);
    assert.ok(await page.evaluate(() => {
      const svg = document.getElementById('download-svg').getBoundingClientRect();
      const png = document.getElementById('download-png').getBoundingClientRect();
      return Math.abs(svg.top - png.top) < 1 && svg.right <= png.left && png.right <= innerWidth;
    }), 'Скачивание SVG и PNG в одном ряду при ширине ' + width);
    if (width === 390) {
      const key = await page.$eval('#avatar-key', input => input.value);
      assert.ok(await page.$eval('#shuffle-mobile', button => button.getBoundingClientRect().top < 390));
      await page.click('#shuffle-mobile');
      assert.notEqual(await page.$eval('#avatar-key', input => input.value), key);
    }
  }
  assert.deepEqual(errors, []);

  console.log('Проверены автономное открытие, каталог и поиск, мимика, копирование, скачивание SVG и прозрачного PNG, вёрстка и ' + variants.length + ' SVG.');
} finally {
  await browser.close();
  const entries = await readdir(downloadDirectory, { withFileTypes: true });
  await Promise.all(entries.filter(entry => entry.isFile()).map(entry => unlink(join(downloadDirectory, entry.name))));
  await rmdir(downloadDirectory);
}
