# Ликокод

Генератор SVG-аватарок по ключу. В каталоге 222 персонажа из 12 семейств, пять вариантов мимики, восемь палитр и четыре формы фона.

**[Открыть демо](https://mryasov-als.github.io/likokod/)**

![Примеры аватарок из каталога](https://raw.githubusercontent.com/mryasov-als/likokod/v3.0.0/preview.png)

## Демо

Откройте `index.html` в браузере. В каталоге есть поиск по названию и фильтр по семейству. Предпросмотр, каталог и скачивание SVG и PNG работают без сервера и интернета.

## Примеры использования

### Установка через npm

```sh
npm install likokod
```

В Node.js и проектах со сборщиком импортируйте функции по имени пакета.

```js
import { generateAvatar, listCharacters, listFamilies } from 'likokod'

const svg = generateAvatar({
  seed: 'user-42',
  character: 'triceratops',
  mood: 'wink',
  palette: 'lime',
  frame: 'circle',
  size: 128
})

const dinosaurs = listCharacters('dino')
const families = listFamilies()
```

`generateAvatar()` возвращает SVG-строку, а `createAvatar()` добавляет имя персонажа и выбранные настройки. Один ключ с одинаковыми настройками даёт тот же SVG в пределах версии генератора.

### В браузере через обычный `<script>`

Положите `likokod.js` рядом со страницей и подключите его перед кодом, который вызывает генератор.

```html
<img id="avatar" width="128" height="128" alt="Аватар пользователя">
<script src="./likokod.js"></script>
<script>
  const svg = Likokod.generateAvatar({ seed: 'user-42', size: 128 })
  document.getElementById('avatar').src =
    'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg)
</script>
```

Функции доступны через `window.Likokod`. `Likokod.generateAvatarPng(options)` возвращает `Promise<Blob>` с PNG.

### В браузере через CDN

Подключите скрипт напрямую через jsDelivr. [Формат ссылок jsDelivr для GitHub](https://github.com/jsdelivr/jsdelivr#github)

```html
<script src="https://cdn.jsdelivr.net/gh/mryasov-als/likokod@v3.0.0/likokod.js"></script>
```

### SVG через браузерный модуль

При прямом подключении браузерного модуля положите `likokod.mjs` рядом со страницей. Добавьте `<img id="avatar" alt="Аватар пользователя">`, выполните код внутри `<script type="module">` и откройте страницу через HTTP(S), например с локального статического сервера.

```js
import { generateAvatar } from './likokod.mjs'

const svg = generateAvatar({ seed: 'user-42', kind: 'robot', frame: 'circle' })
document.querySelector('#avatar').src =
  'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg)
```

### PNG в браузере

`generateAvatarPng()` возвращает `Blob` с типом `image/png`. Функция принимает те же параметры, что и `generateAvatar()`, включая размер и прозрачный фон.

Для экспорта PNG на странице с CSP достаточно разрешить `blob:` в `img-src`. Разрешённый в `img-src` `data:` служит запасным вариантом.

При прямом подключении браузерного модуля используйте в импорте путь `./likokod.mjs`.

```js
import { generateAvatarPng } from 'likokod'

const png = await generateAvatarPng({
  seed: 'user-42',
  size: 512,
  frame: 'transparent'
})
const bytes = await png.arrayBuffer()
```

### SVG и PNG в Node.js

Установите генератор и рендерер SVG. Сохраните пример в `example.mjs` и запустите `node example.mjs`.

```sh
npm install likokod @resvg/resvg-js
```

```js
import { writeFile } from 'node:fs/promises'
import { Resvg } from '@resvg/resvg-js'
import { generateAvatar } from 'likokod'

const svg = generateAvatar({ seed: 'user-42', size: 512, frame: 'transparent' })
const png = new Resvg(svg, { font: { loadSystemFonts: false } }).render().asPng()

await writeFile('avatar.svg', svg, 'utf8')
await writeFile('avatar.png', png)
```

## Сборка и проверки

Исходники генератора и демо находятся в `src/`, данные новых семейств в `src/catalog/`. Команда `npm run build` собирает `index.html`, `likokod.js` и `likokod.mjs`. Команда `npm test` проверяет каталог и генерацию. Для этих команд достаточно Node.js.

Для браузерной проверки выполните `npm ci --include=dev` и `npm run test:browser`. На Windows скрипт по умолчанию ищет Chrome в стандартной папке. Если браузер установлен в другом месте, укажите путь к исполняемому файлу в переменной `LIKOKOD_CHROME_PATH`.

## Лицензии

- Лицензия 0BSD действует для всего кода проекта, включая демо, скрипты сборки и тесты, а также для созданных для проекта иконок интерфейса. [Текст лицензии](LICENSE)
- Рисунки персонажей, включая `preview.png`, и созданные генератором аватарки SVG и PNG доступны по CC0 1.0. [Текст CC0](LICENSE-ARTWORK)
- В демо используется шрифт Manrope под SIL Open Font License 1.1. [Текст лицензии Manrope](https://github.com/mryasov-als/likokod/blob/master/src/assets/manrope.OFL.txt)
