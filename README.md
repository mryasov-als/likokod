# Ликокод

Генератор SVG-аватарок по ключу. В каталоге 222 персонажа из 12 семейств, пять вариантов мимики, восемь палитр и четыре формы фона.

![Примеры аватарок из каталога](preview.png)

## Демо

Откройте `index.html` в браузере. В каталоге есть поиск по названию и фильтр по семейству. Предпросмотр, каталог и скачивание SVG и PNG работают без сервера и интернета.

## Примеры использования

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

Этот адрес станет доступен, когда `likokod.js` будет опубликован на GitHub под тегом `v3.0.0`. [Формат ссылок jsDelivr для GitHub](https://github.com/jsdelivr/jsdelivr#github)

```html
<script src="https://cdn.jsdelivr.net/gh/mryasov-als/likokod@v3.0.0/likokod.js"></script>
```

### SVG по ключу

Если пользуетесь `import`, скопируйте `likokod.mjs` в свой проект. Генерация SVG работает в браузере и Node.js без зависимостей.

В браузере выполняйте примеры с `import` внутри `<script type="module">` и открывайте страницу через HTTP(S), например с локального статического сервера.

```js
import { generateAvatar, listCharacters, listFamilies } from './likokod.mjs'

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

### SVG прямо на странице

Добавьте в страницу `<img id="avatar" alt="Аватар пользователя">` и запустите этот код в браузерном модуле. В этом примере генератор сам выбирает персонажа из семейства роботов.

```js
import { generateAvatar } from './likokod.mjs'

const svg = generateAvatar({ seed: 'user-42', kind: 'robot', frame: 'circle' })
document.querySelector('#avatar').src =
  'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg)
```

### PNG в браузере

`generateAvatarPng()` возвращает `Blob` с типом `image/png`. Функция принимает те же параметры, что и `generateAvatar()`, включая размер и прозрачный фон.

Для экспорта PNG на странице с CSP достаточно разрешить `blob:` в `img-src`. Разрешённый в `img-src` `data:` служит запасным вариантом.

```js
import { generateAvatarPng } from './likokod.mjs'

const png = await generateAvatarPng({
  seed: 'user-42',
  size: 512,
  frame: 'transparent'
})
const bytes = await png.arrayBuffer()
```

### SVG и PNG в Node.js

Установите `@resvg/resvg-js` в проект, где вы хотите сохранять PNG. Пример ниже можно сохранить в `example.mjs` рядом с `likokod.mjs` и запустить через `node example.mjs`.

```sh
npm install @resvg/resvg-js
```

```js
import { writeFile } from 'node:fs/promises'
import { Resvg } from '@resvg/resvg-js'
import { generateAvatar } from './likokod.mjs'

const svg = generateAvatar({ seed: 'user-42', size: 512, frame: 'transparent' })
const png = new Resvg(svg, { font: { loadSystemFonts: false } }).render().asPng()

await writeFile('avatar.svg', svg, 'utf8')
await writeFile('avatar.png', png)
```

## Сборка и проверки

Исходники генератора и демо находятся в `src/`, данные новых семейств в `src/catalog/`. Команда `npm run build` собирает `index.html`, `likokod.js` и `likokod.mjs`. Команда `npm test` проверяет каталог и генерацию. Для этих команд достаточно Node.js.

Для браузерной проверки выполните `npm ci --include=dev` и `npm run test:browser`. На Windows скрипт по умолчанию ищет Chrome в стандартной папке. Если браузер установлен в другом месте, укажите путь к исполняемому файлу в переменной `LIKOKOD_CHROME_PATH`.

## Публикация демо на GitHub Pages

Готовый `index.html` уже находится в корне. Файл `.nojekyll` позволяет GitHub Pages опубликовать его как обычную статическую страницу.

1. Отправьте ветку `master` в публичный репозиторий. [mryasov-als/likokod](https://github.com/mryasov-als/likokod)
2. В репозитории откройте **Settings → Pages**. Выберите **Deploy from a branch**, ветку `master` и папку `/ (root)`, затем нажмите **Save**. [Инструкция GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
3. После публикации скопируйте адрес из **Settings → Pages → Visit site**. Вставьте его в поле **About → Website** на главной странице репозитория. Ссылку также можно поставить под названием проекта в README.

```md
[Открыть демо](https://mryasov-als.github.io/likokod/)
```

## Лицензии

- Лицензия 0BSD действует для всего кода проекта, включая демо, скрипты сборки и тесты, а также для созданных для проекта иконок интерфейса. [Текст лицензии](LICENSE)
- Рисунки персонажей, включая `preview.png`, и созданные генератором аватарки SVG и PNG доступны по CC0 1.0. [Текст CC0](LICENSE-ARTWORK)
- Встроенный шрифт Manrope распространяется по SIL Open Font License 1.1. [Текст лицензии Manrope](src/assets/manrope.OFL.txt)
