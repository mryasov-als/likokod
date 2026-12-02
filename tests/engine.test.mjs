import assert from 'node:assert/strict';
import test from 'node:test';

import * as engine from '../likokod.mjs';
const expectedFamilies = {
  animal: 32, robot: 20, wonder: 14, dino: 16, sea: 20, food: 24,
  space: 16, plant: 16, bug: 16, object: 18, vehicle: 16, music: 14
};
const moods = ['smile', 'wink', 'sleepy', 'surprised', 'grumpy'];
const palettes = ['apricot', 'lime', 'lilac', 'lagoon', 'rose', 'sky', 'honey', 'graphite'];
const frames = ['rounded', 'circle', 'square', 'transparent'];

function catalog(kind) {
  assert.equal(typeof engine?.listCharacters, 'function', 'Модуль экспортирует каталог персонажей');
  return engine.listCharacters(kind);
}

const figure = svg => svg.split('<g data-layer="character"')[1].replace(/^.*?>/, '');

test('в каталоге 222 уникальных рисунка в двенадцати семействах', () => {
  const entries = catalog();
  assert.equal(entries.length, 222);
  assert.equal(new Set(entries.map(entry => entry.id)).size, 222);
  assert.equal(new Set(entries.map(entry => entry.name)).size, 222);
  assert.deepEqual(Object.fromEntries(engine.listFamilies().map(({ id, count }) => [id, count])), expectedFamilies);
  for (const [kind, count] of Object.entries(expectedFamilies)) {
    assert.equal(catalog(kind).length, count, kind);
  }
  assert.deepEqual(catalog('wonder').slice(0, 4).map(entry => entry.id), ['cloud', 'sprout', 'comet', 'ember']);
  const shapes = new Set(entries.map(({ id: character }) => {
    const { svg } = engine.createAvatar({ seed: 'образец', character, frame: 'transparent', palette: 'lilac' });
    return [...figure(svg).matchAll(/<path d="([^"]+)"/g)].slice(0, 6).map(match => match[1]).join('|');
  }));
  assert.equal(shapes.size, 222);
});

test('персонажа можно выбрать по идентификатору и получить его семью автоматически', () => {
  for (const { id: character, kind, name } of catalog()) {
    const options = { seed: 'проект-42', character, palette: 'sky', frame: 'transparent', size: 64 };
    const result = engine.createAvatar(options);
    assert.deepEqual([result.character, result.kind, result.name], [character, kind, name]);
    assert.equal(result.svg, engine.generateAvatar({ ...options, kind }));
    assert.match(result.svg, /width="64" height="64" viewBox="0 0 256 256"/);
    assert.doesNotMatch(result.svg, /data-layer="background"/);
  }
});

test('выбор мимики меняет каждый из 222 рисунков', () => {
  for (const { id: character } of catalog()) {
    const examples = moods.map(mood => engine.createAvatar({ seed: 'один-ключ', character, mood }));
    assert.deepEqual(examples.map(avatar => avatar.mood), moods);
    assert.equal(new Set(examples.map(avatar => figure(avatar.svg))).size, moods.length, character);
  }
});

test('у утки и тукана в профиль виден один глаз возле клюва', () => {
  const birds = { duck: [83, 91], toucan: [114, 122] };
  for (const [character, [minX, maxX]] of Object.entries(birds)) {
    for (const mood of moods) {
      const svg = engine.generateAvatar({ character, mood, seed: 'профиль', frame: 'transparent' });
      const eyes = [...figure(svg).matchAll(/<ellipse cx="([^"]+)" cy="([^"]+)"/g)];
      const openEye = mood !== 'wink' && mood !== 'sleepy';
      assert.equal(eyes.length, openEye ? 1 : 0, character + '/' + mood);
      if (openEye) {
        const [, x, y] = eyes[0];
        assert.ok(Number(x) >= minX && Number(x) <= maxX, character);
        assert.ok(Number(y) >= 90 && Number(y) <= 106, character);
      }
    }
  }
});

test('один ключ воспроизводит рисунок, а размер и фон сохраняют персонажа', () => {
  const options = { seed: 'пользователь-456 🦝', kind: 'dino', palette: 'graphite', mood: 'wink' };
  const sample = engine?.createAvatar(options);
  assert.ok(sample);
  assert.equal(engine.AVATAR_VERSION, 3);
  assert.equal(sample.svg, engine.generateAvatar({ ...options }));
  for (const frame of frames) {
    const next = engine.createAvatar({ ...options, frame, size: 512 });
    assert.equal(figure(next.svg), figure(sample.svg));
    assert.equal(next.svg.includes('data-layer="background"'), frame !== 'transparent');
  }
  assert.equal(engine.generateAvatar({ seed: 456 }), engine.generateAvatar({ seed: '456' }));
});

test('автоматический выбор покрывает каталог, палитры и мимику', () => {
  const generated = Array.from({ length: 4500 }, (_, index) => engine?.createAvatar({ seed: 'auto-' + index }));
  assert.ok(generated[0]);
  assert.equal(new Set(generated.map(avatar => avatar.character)).size, 222);
  assert.deepEqual([...new Set(generated.map(avatar => avatar.kind))].sort(), Object.keys(expectedFamilies).sort());
  assert.deepEqual([...new Set(generated.map(avatar => avatar.mood))].sort(), [...moods].sort());
  assert.deepEqual([...new Set(generated.map(avatar => avatar.palette))].sort(), [...palettes].sort());
  assert.equal(new Set(generated.map(avatar => avatar.svg)).size, 4500);
});

test('даже зафиксированный персонаж меняется на разных ключах', () => {
  for (const character of ['fox', 'lens', 'cloud', 'triceratops', 'octopus', 'taco']) {
    const drawings = new Set(Array.from({ length: 256 }, (_, seed) => figure(engine.generateAvatar({
      seed, character, mood: 'smile', palette: 'sky', frame: 'transparent'
    }))));
    assert.equal(drawings.size, 256, character);
  }
});

test('данные каталога изолированы от кода, а некорректные параметры отклоняются', () => {
  const characters = catalog('animal');
  characters[0].name = 'другое имя';
  assert.equal(catalog('animal')[0].name, 'Лиса');
  assert.throws(() => catalog('__proto__'), RangeError);
  assert.throws(() => engine.generateAvatar({ character: '__proto__' }), RangeError);
  assert.throws(() => engine.generateAvatar({ character: 'octopus', kind: 'food' }), RangeError);
  assert.throws(() => engine.generateAvatar({ seed: Infinity }), TypeError);
  assert.throws(() => engine.generateAvatar({ mood: 'other' }), RangeError);
  assert.throws(() => engine.generateAvatar({ palette: 'none' }), RangeError);
  assert.throws(() => engine.generateAvatar({ frame: 'url(x)' }), RangeError);
  assert.throws(() => engine.generateAvatar({ size: 4097 }), RangeError);
  assert.doesNotMatch(engine.generateAvatar({ seed: '"><script>alert(1)</script>' }), /alert|<script|\son\w+=|url\(/i);
});
