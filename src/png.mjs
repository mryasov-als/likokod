function toImageUrl(svg) {
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
}

async function rasterizeAvatarPng(svg) {
  if (typeof document === 'undefined' || typeof Image !== 'function') {
    throw new Error('Для generateAvatarPng() нужен браузер. В Node.js используйте generateAvatar() и рендерер SVG.');
  }

  const image = new Image();
  const svgUrl = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml;charset=utf-8' }));
  try {
    image.src = svgUrl;
    await image.decode();
  } catch {
    // Резервный путь для страниц, где политика изображений разрешает только data:.
    image.src = toImageUrl(svg);
    await image.decode();
  } finally {
    URL.revokeObjectURL(svgUrl);
  }

  const canvas = document.createElement('canvas');
  canvas.width = image.naturalWidth;
  canvas.height = image.naturalHeight;
  const context = canvas.getContext('2d');
  if (!context) throw new Error('Контекст рисования недоступен.');
  context.drawImage(image, 0, 0);

  const png = await new Promise(resolve => canvas.toBlob(resolve, 'image/png'));
  if (!png) throw new Error('Не удалось сформировать PNG.');
  return png;
}

/**
 * Возвращает PNG-аватарку в браузере. Размер и фон задаются теми же параметрами, что у generateAvatar().
 * @param {AvatarOptions} [options]
 * @returns {Promise<Blob>}
 */
export async function generateAvatarPng(options) {
  return rasterizeAvatarPng(generateAvatar(options));
}
