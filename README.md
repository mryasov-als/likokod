# Ликокод

Генератор SVG-аватарок по ключу. В каталоге 222 персонажа из 12 семейств, пять вариантов мимики, восемь палитр и четыре формы фона.

![Примеры аватарок из каталога](preview.png)

## Использование

Откройте `index.html` в браузере. В каталоге есть поиск по названию и фильтр по семейству. Предпросмотр, каталог и скачивание SVG и PNG работают без сервера и интернета.

Чтобы подключить генератор к другому проекту, возьмите файл `likokod.mjs`. Модуль работает в браузере и Node.js без зависимостей.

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

## Сборка и проверки

Исходники генератора и демо находятся в `src/`, данные новых семейств в `src/catalog/`. Команда `npm run build` собирает `index.html` и `likokod.mjs`. Команда `npm test` проверяет каталог и генерацию. Для этих команд достаточно Node.js.

Для браузерной проверки выполните `npm ci --include=dev` и `npm run test:browser`. На Windows скрипт по умолчанию ищет Chrome в стандартной папке. Если браузер установлен в другом месте, укажите путь к исполняемому файлу в переменной `LIKOKOD_CHROME_PATH`.

## Шрифт

Демо использует Manrope по лицензии SIL Open Font License 1.1. [Текст лицензии](src/assets/manrope.OFL.txt)
