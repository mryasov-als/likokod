export const AVATAR_VERSION = 3;

const PALETTES = {
  apricot: { background: '#ffd2a0', halo: '#ffedc4', main: '#ff9e56', shade: '#e67348', ink: '#362331', light: '#fff5df', cheek: '#f18073', accent: '#ffda66' },
  lime: { background: '#dfeaa2', halo: '#f3f7c6', main: '#b9d85d', shade: '#8cba4a', ink: '#2a3426', light: '#fff9db', cheek: '#ec956b', accent: '#f6ef92' },
  lilac: { background: '#dacefc', halo: '#f0e7ff', main: '#ac94f6', shade: '#8a70dc', ink: '#322650', light: '#fff4f8', cheek: '#f18eb5', accent: '#ffcc7e' },
  lagoon: { background: '#bfeadf', halo: '#e1f9ef', main: '#70d1bb', shade: '#46ad9d', ink: '#213e41', light: '#f2fff2', cheek: '#f68e80', accent: '#f4eb91' },
  rose: { background: '#f6c5da', halo: '#ffe7ed', main: '#f4a5c0', shade: '#dc7ba5', ink: '#43273d', light: '#fff0dc', cheek: '#ef867f', accent: '#ffda8c' },
  sky: { background: '#bedff9', halo: '#e7f7ff', main: '#84bded', shade: '#5d97d2', ink: '#24385a', light: '#f8faff', cheek: '#f39d95', accent: '#f6e596' },
  honey: { background: '#f8e7a0', halo: '#fff2bc', main: '#efc858', shade: '#d7a443', ink: '#463424', light: '#fff8d9', cheek: '#f08773', accent: '#f5e784' },
  graphite: { background: '#d4dbe0', halo: '#e9eff0', main: '#9faebd', shade: '#778c9e', ink: '#27333f', light: '#faf3e4', cheek: '#ef9d8d', accent: '#dde78d' }
};

const ANIMALS = {
  fox: {
    name: 'Лиса',
    outline: 'M53 115 48 53 Q46 37 59 43 L103 75 Q128 66 153 75 L199 43 Q211 37 209 54 L204 115 Q220 125 219 145 L224 155 214 158 Q207 184 179 197 Q153 211 128 212 Q102 211 77 197 Q49 184 42 158 L32 155 37 145 Q35 126 53 115Z',
    light: 'M41 145 Q65 132 89 146 Q111 160 128 160 Q146 160 168 146 Q192 132 215 145 Q210 179 177 194 Q152 208 128 208 Q104 208 79 194 Q46 178 41 145Z',
    ear: 'M57 57 89 81 Q70 87 61 101Z M199 57 167 81 Q186 87 195 101Z',
    shade: 'M206 115 Q219 123 217 142 Q204 136 194 136 L184 123 Q180 108 173 96 L198 83Z'
  },
  cat: {
    name: 'Кот',
    outline: 'M49 109 47 58 Q47 41 60 46 L100 73 Q128 66 156 73 L196 46 Q209 41 209 58 L207 109 Q222 127 220 153 Q218 186 184 201 Q163 211 128 211 Q93 211 72 201 Q38 186 36 153 Q34 127 49 109Z',
    light: 'M54 157 Q76 148 96 159 Q113 167 128 158 Q143 167 160 159 Q180 148 202 157 Q201 188 176 197 Q154 208 128 208 Q100 208 80 197 Q55 188 54 157Z',
    ear: 'M57 59 85 78 Q68 84 58 97Z M199 59 171 78 Q188 84 198 97Z',
    shade: 'M173 82 Q206 101 216 128 Q224 157 207 180 Q195 192 181 197 Q197 170 192 135 Q189 107 173 82Z'
  },
  bear: {
    name: 'Медведь',
    outline: 'M53 104 C32 91 33 63 49 52 C65 41 87 45 96 67 Q128 58 160 67 C169 45 191 41 207 52 C223 63 224 91 203 104 Q222 127 220 155 Q219 185 190 201 Q166 213 128 212 Q90 213 66 201 Q37 185 36 155 Q34 127 53 104Z',
    light: 'M80 174 Q80 148 128 147 Q175 148 176 174 Q177 198 128 198 Q79 198 80 174Z',
    ear: 'M61 87 C48 82 49 69 57 64 C66 58 76 65 79 73Z M195 87 C208 82 207 69 199 64 C190 58 180 65 177 73Z',
    shade: 'M175 76 Q210 92 217 133 Q223 166 203 187 Q188 200 172 203 Q190 179 189 147 Q191 104 175 76Z'
  },
  hare: {
    name: 'Заяц',
    outline: 'M73 115 C55 91 52 48 68 31 C87 13 112 40 116 87 Q127 85 139 87 C143 45 165 16 184 29 C204 42 199 91 181 114 Q210 133 209 160 Q210 191 179 205 Q158 215 128 215 Q98 215 77 205 Q46 191 47 160 Q46 133 73 115Z',
    light: 'M62 166 Q82 154 104 164 Q119 169 128 162 Q137 169 152 164 Q174 154 194 166 Q194 195 167 205 Q145 213 128 211 Q111 213 89 205 Q62 195 62 166Z',
    ear: 'M84 101 C71 80 67 50 77 43 C88 37 102 59 102 91Z M153 91 C154 63 168 39 178 41 C189 43 183 79 170 101Z',
    shade: 'M175 118 Q209 139 205 170 Q202 190 181 201 Q185 182 181 163 Q177 144 163 125Z',
    faceY: 7
  },
  raccoon: {
    name: 'Енот',
    outline: 'M52 106 Q32 88 40 65 Q51 43 72 54 Q83 59 93 75 Q128 64 163 75 Q173 59 184 54 Q205 43 216 65 Q224 88 204 106 Q224 126 219 154 L223 157 213 164 Q200 208 128 212 Q56 208 43 164 L33 157 37 154 Q32 126 52 106Z',
    light: 'M41 145 Q59 120 81 117 Q102 114 128 135 Q154 114 175 117 Q197 120 215 145 Q211 176 186 193 Q163 208 128 208 Q93 208 70 193 Q45 176 41 145Z',
    ear: 'M61 91 Q43 77 53 68 Q62 60 78 79Z M195 91 Q213 77 203 68 Q194 60 178 79Z',
    shade: 'M46 139 C61 105 92 98 117 119 C121 139 105 153 78 157 Q61 157 46 146Z M210 139 C195 105 164 98 139 119 C135 139 151 153 178 157 Q195 157 210 146Z',
    mask: true
  }
};

const ROBOTS = {
  aerial: { name: 'Робот с антенной', shell: 'M50 115 Q50 82 78 73 Q101 65 151 68 Q204 69 205 111 L205 157 Q205 194 169 202 L84 202 Q50 197 50 164Z', aerial: 'stem', visor: 'pair' },
  capsule: { name: 'Робот-капсула', shell: 'M63 80 Q86 62 128 62 Q170 62 193 80 Q207 94 207 136 L205 171 Q202 200 168 209 L88 209 Q54 200 51 171 L49 136 Q49 94 63 80Z', aerial: 'twins', visor: 'capsule' },
  lens: { name: 'Робот с объективом', shell: 'M55 106 Q55 89 68 80 L90 67 Q99 61 112 61 L159 61 Q174 62 183 71 L198 90 Q204 98 204 114 L204 166 Q204 183 185 195 L165 206 L93 206 L72 195 Q55 185 55 168Z', aerial: 'dish', visor: 'lens' },
  terminal: { name: 'Робот с экраном', shell: 'M50 91 Q55 74 76 69 L179 69 Q203 74 208 93 L211 158 Q210 185 194 198 Q176 207 129 207 Q82 207 64 198 Q48 185 46 158Z', aerial: 'short', visor: 'terminal' }
};

const WONDERS = {
  cloud: {
    name: 'Облачко',
    outline: 'M50 139 Q41 110 66 94 Q65 68 94 59 Q114 51 131 64 Q151 45 173 57 Q196 66 198 92 Q225 106 218 137 Q228 155 216 174 Q203 192 180 188 L166 201 Q153 211 140 196 Q128 214 114 201 L103 190 Q83 201 67 189 Q45 183 44 162 Q43 149 50 139Z',
    shade: 'M53 165 Q70 181 101 170 Q122 190 140 178 Q160 191 177 173 Q195 177 214 159 Q208 186 179 184 L164 199 Q153 207 140 192 Q125 210 116 198 L104 186 Q79 199 62 181Z',
    shine: 'M82 105 Q79 86 94 79 Q106 73 119 80', faceY: 3
  },
  sprout: {
    name: 'Росток',
    outline: 'M49 159 Q48 123 80 102 Q96 91 118 90 Q103 86 94 70 Q85 51 92 37 Q118 43 128 67 Q143 40 173 40 Q176 69 156 86 Q148 92 141 95 Q165 96 184 112 Q207 130 207 157 Q208 195 180 207 Q158 217 128 216 Q98 217 76 207 Q48 195 49 159Z',
    shade: 'M160 107 Q199 121 203 150 Q208 182 187 198 Q164 213 130 212 Q162 200 169 173 Q180 137 160 107Z',
    shine: 'M67 143 Q76 124 97 117 M107 51 Q118 61 124 81 M160 52 Q145 65 139 82', faceY: 15
  },
  comet: {
    name: 'Комета',
    outline: 'M40 117 Q38 101 56 97 L96 88 117 48 Q125 32 135 47 L158 87 200 94 Q219 99 214 115 Q212 122 204 128 L177 155 184 194 Q188 215 169 213 Q163 212 156 208 L128 193 94 211 Q76 223 71 207 Q69 202 71 194 L78 156 47 126 Q42 121 40 117Z',
    shade: 'M174 106 Q204 105 209 111 L176 151 Q173 153 174 160 L180 196 Q185 214 169 209 L137 192 Q162 182 160 155 Q162 131 174 106Z',
    shine: 'M72 112 103 105 Q109 104 113 97 L126 67', faceY: 4
  },
  ember: {
    name: 'Огонёк',
    outline: 'M48 158 Q43 132 63 105 Q79 84 82 62 Q101 71 105 93 Q124 67 127 32 Q157 54 167 83 Q172 98 170 114 Q185 106 188 92 Q216 118 211 161 Q207 194 181 207 Q159 218 129 217 Q95 219 71 202 Q53 188 48 158Z',
    shade: 'M163 102 Q171 122 167 133 Q193 125 190 109 Q215 138 205 171 Q199 194 176 204 Q158 213 138 213 Q164 198 170 171 Q177 147 163 102Z',
    shine: 'M71 147 Q69 129 88 108 M130 97 Q140 79 137 63', faceY: 13
  }
};

const FAMILIES = {
  animal: { ...ANIMALS, ...EXTRA_ANIMALS, ...ANIMAL_ADDITIONS },
  robot: { ...ROBOTS, ...EXTRA_ROBOTS, ...ROBOT_ADDITIONS },
  wonder: { ...WONDERS, ...WONDER_ADDITIONS },
  dino: { ...DINOSAURS, ...DINO_ADDITIONS },
  sea: { ...SEA, ...SEA_ADDITIONS },
  food: { ...FOOD, ...FOOD_ADDITIONS },
  space: SPACE_CHARACTERS,
  plant: PLANT_CHARACTERS,
  bug: BUG_CHARACTERS,
  object: OBJECT_CHARACTERS,
  vehicle: VEHICLE_CHARACTERS,
  music: MUSIC_CHARACTERS
};
const FAMILY_NAMES = {
  animal: 'Звери',
  robot: 'Роботы',
  wonder: 'Чудеса',
  dino: 'Динозавры',
  sea: 'Море',
  food: 'Еда',
  space: 'Космос',
  plant: 'Растения',
  bug: 'Букашки',
  object: 'Предметы',
  vehicle: 'Транспорт',
  music: 'Музыка'
};

const CHARACTERS_BY_FAMILY = new Map(Object.entries(FAMILIES).map(([kind, figures]) => [
  kind, Object.entries(figures).map(([id, definition]) => ({ id, kind, name: definition.name }))
]));
const CATALOG = [...CHARACTERS_BY_FAMILY.values()].flat();
const CHARACTERS = new Map(CATALOG.map(entry => [entry.id, entry]));
const PALETTE_IDS = Object.keys(PALETTES);
const FRAMES = ['rounded', 'circle', 'square', 'transparent'];
const MOODS = ['smile', 'wink', 'sleepy', 'surprised', 'grumpy'];

function hash(text) {
  let value = 2166136261;
  for (let index = 0; index < text.length; index++) {
    value = Math.imul(value ^ text.charCodeAt(index), 16777619);
  }
  value = Math.imul(value ^ (value >>> 16), 0x7feb352d);
  value = Math.imul(value ^ (value >>> 15), 0x846ca68b);
  return (value ^ (value >>> 16)) >>> 0;
}

// Независимые потоки сохраняют черты персонажа при смене палитры и фона.
function randomStream(seed, channel) {
  const namespace = `likokod/${AVATAR_VERSION}/${channel}`;
  let a = hash(`${namespace}/a/${seed}`);
  let b = hash(`${namespace}/b/${seed}`);
  let c = hash(`${namespace}/c/${seed}`);
  let counter = 0;
  return limit => {
    const value = (a + b + counter) | 0;
    counter = (counter + 1) | 0;
    a = b ^ (b >>> 9);
    b = (c + (c << 3)) | 0;
    c = (((c << 21) | (c >>> 11)) + value) | 0;
    return Math.floor(((value >>> 0) / 4294967296) * limit);
  };
}

function pickOption(option, choices, label, random) {
  if (option === 'auto' && random) return choices[random(choices.length)];
  if (choices.includes(option)) return option;
  const available = random ? ['auto', ...choices] : choices;
  throw new RangeError(`Недопустимое значение ${label}. Допустимые значения — ${available.join(', ')}.`);
}

function getTraits(random, mood) {
  const mouth = { smile: random(2) === 0 ? 1 : 3, wink: 3, sleepy: 0, surprised: 2, grumpy: 4 };
  return {
    tilt: (random(101) - 50) / 10,
    scale: (965 + random(61)) / 1000,
    shiftX: (random(25) - 12) / 10,
    shiftY: (random(25) - 12) / 10,
    gaze: random(9) - 4,
    gap: random(7) - 3,
    eyeLift: random(7) - 3,
    eye: random(4),
    mouth: mouth[mood],
    mood,
    mark: random(4),
    antenna: random(10),
    cheeks: random(3),
    faceWidth: (885 + random(256)) / 1000,
    faceHeight: (925 + random(156)) / 1000
  };
}

function path(d, fill, extra = '') {
  return `<path d="${d}" fill="${fill}" ${extra}/>`;
}

function circle(cx, cy, radius, fill, extra = '') {
  return `<circle cx="${cx}" cy="${cy}" r="${radius}" fill="${fill}" ${extra}/>`;
}

function ellipse(cx, cy, rx, ry, fill, extra = '') {
  return `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fill}" ${extra}/>`;
}

function rect(x, y, width, height, radius, fill, extra = '') {
  return `<rect x="${x}" y="${y}" width="${width}" height="${height}" rx="${radius}" fill="${fill}" ${extra}/>`;
}

function stroke(color, width) {
  return `stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"`;
}

function line(d, color, width = 5) {
  return path(d, 'none', stroke(color, width));
}

function sparkle(x, y, radius, color) {
  return path(`M0 ${-radius} Q1 -1 ${radius} 0 Q1 1 0 ${radius} Q-1 1 ${-radius} 0 Q-1 -1 0 ${-radius}Z`, color,
    `transform="translate(${x} ${y})"`);
}

function drawBackground(frame, palette, random) {
  if (frame === 'transparent') return '';

  const { background, halo, ink, light } = palette;
  const base = frame === 'circle' ? circle(128, 128, 128, background) :
    rect(0, 0, 256, 256, frame === 'rounded' ? 36 : 0, background);
  const centerY = 121 + random(13);
  const ringRadius = 83 + random(10);
  const accents = [[49, 70], [204, 62], [223, 113], [216, 179], [182, 215], [73, 215], [37, 173], [33, 121]];
  const stars = accents.map(([x, y], index) => {
    const left = x + random(11) - 5;
    const top = y + random(11) - 5;
    if ((index + random(4)) % 3 === 0) return sparkle(left, top, 4 + random(4), light);
    return circle(left, top, 1.6 + random(4) / 2, index % 2 ? light : halo);
  });

  const pattern = random(3);
  const orbit = circle(128, centerY, ringRadius, halo);
  const rings = circle(128, centerY, ringRadius + 8, 'none', `${stroke(light, 1.25)} opacity=".75"`);
  const wave = path('M35 149Q61 187 102 194Q147 205 185 165Q212 135 219 103Q227 148 204 176Q173 213 127 213Q62 213 35 149Z', halo);
  const satellites = circle(58, 94, 21, halo) + circle(199, 74, 15, halo) + circle(211, 151, 14, halo);
  const backdrop = [orbit + rings, orbit + satellites, wave + rings][pattern];
  return `<g data-layer="background">${base}${backdrop}` +
    `${ellipse(128, 212, 69, 10, ink, 'opacity=".12"')}${stars.join('')}</g>`;
}

function closedEye(x, y, mood, index, color, width, radius) {
  if (mood === 'wink' && index === 0) {
    return line(`M${x - radius} ${y + 2}q${radius} -${radius + 3} ${radius * 2} 0`, color, width);
  }
  if (mood === 'sleepy') {
    return line(`M${x - radius} ${y}q${radius} ${radius - 1} ${radius * 2} 0`, color, width);
  }
  return '';
}

function sternBrow(x, y, index, color, width, radius) {
  const rise = index === 0 ? 4 : -4;
  return line(`M${x - radius} ${y}l${radius * 2} ${rise}`, color, width);
}

function drawEyes(y, traits, palette) {
  const { ink, light } = palette;
  const sizes = [[16, 18], [16, 15], [14, 18], [16, 17]];
  const [rx, ry] = sizes[traits.eye];
  return [94 + traits.gap, 162 - traits.gap].map((x, index) => {
    const closed = closedEye(x, y, traits.mood, index, ink, 5, 11);
    if (closed) return closed;
    const pupil = x + traits.gaze;
    const lid = traits.eye === 3 && traits.mood === 'smile' ? line(`M${x - 13} ${y - 8}Q${x} ${y - 5} ${x + 13} ${y - 8}`, ink, 3) : '';
    const brow = traits.mood === 'grumpy' ? sternBrow(x, y - 19, index, ink, 4.7, 13) : '';
    const pupilSize = traits.mood === 'surprised' ? 4 : 5.3;
    return ellipse(x, y, rx, ry, light, stroke(ink, 4)) +
      ellipse(pupil, y + 2, pupilSize, pupilSize * 1.5, ink) + circle(pupil + 1.6, y - 1.2, 2.1, '#ffffff') + lid + brow;
  }).join('');
}

function drawCheeks(y, traits, palette, spread = 49) {
  return [128 - spread, 128 + spread].map(x => {
    if (traits.cheeks === 0) return ellipse(x, y, 10, 5, palette.cheek);
    if (traits.cheeks === 1) return line(`M${x - 6} ${y + 3}l4-6m4 6 4-6`, palette.cheek, 3.5);
    return circle(x - 5, y + 1, 2.7, palette.cheek) + circle(x + 4, y - 2, 2.7, palette.cheek);
  }).join('');
}

function drawMouth(y, style, palette) {
  const { ink, cheek } = palette;
  const mouths = [
    line('M116 0q5 9 12 2 7 7 12-2', ink, 4),
    line('M117 0q11 14 22 0', ink, 4.3),
    ellipse(128, 4, 5, 5.6, ink),
    path('M116 0Q128 4 140 0Q138 14 128 14Q118 14 116 0Z', ink) + ellipse(128, 9, 5.3, 2.7, cheek),
    line('M118 6q10-9 20 0', ink, 4)
  ];
  return `<g transform="translate(0 ${y})">${mouths[style]}</g>`;
}

function drawAnimal(animal, traits, palette) {
  const { main, shade, ink, light, cheek } = palette;
  const y = 126 + (animal.faceY ?? 0) + traits.eyeLift;
  const marks = [
    line('M119 92l3 9m8-11v11m8-10-3 9', shade, 4.5),
    path('M128 89q12 8 0 19-12-11 0-19Z', light),
    line('M120 91q8 7 16 0m-12 11 4 3 4-3', shade, 4.2),
    circle(125, 93, 3.5, shade) + circle(135, 101, 3, shade)
  ];
  const whiskers = animal === ANIMALS.cat ? line(`M48 ${y + 25}l20-3m-18 11 17-3m121-8 20 3m-19 5 17 3`, ink, 3.2) : '';
  const nose = path('M119 0Q128-3 137 0Q140 4 131 10Q128 12 125 10Q116 4 119 0Z', ink);
  const coat = animal.mask ? path(animal.light, light) + path(animal.shade, ink) :
    path(animal.shade, shade) + path(animal.light, light);

  const face = drawEyes(y, traits, palette) + drawCheeks(y + 28, traits, palette, 51) +
    `<g transform="translate(0 ${y + 21})">${nose}</g>` +
    line(`M128 ${y + 29}v8`, ink, 3.7) + drawMouth(y + 37, traits.mouth, palette);
  return path(animal.outline, main) + coat + path(animal.ear, animal === ANIMALS.hare ? cheek : shade) +
    (animal === ANIMALS.hare ? '' : marks[traits.mark]) + path(animal.outline, 'none', stroke(ink, 6)) +
    whiskers + stretchFace(128, y, traits, face);
}

function drawAerial(type, traits, palette) {
  const { ink, shade, light, accent } = palette;
  const tip = 35 + traits.antenna;
  const border = stroke(ink, 4.8);
  if (type === 'twins') {
    return line(`M86 81 77 ${tip + 13}M170 81l9 ${tip - 68}`, ink, 5) +
      circle(77, tip + 13, 7, accent, border) + circle(179, tip + 13, 7, accent, border);
  }
  if (type === 'dish') {
    return line(`M128 68 135 ${tip + 12}`, ink, 5) +
      path(`M115 ${tip - 4}q20 9 43 0-3 22-22 22-18 0-21-22Z`, shade, border) +
      circle(137, tip - 5, 4, light, stroke(ink, 2.5));
  }
  if (type === 'short') {
    return line(`M96 76 86 ${tip + 10}M160 76 167 ${tip + 19}`, ink, 5) +
      rect(76, tip + 3, 16, 12, 4, accent, border) + circle(167, tip + 19, 5.5, light, border);
  }
  return line(`M128 81 128 ${tip}`, ink, 5.5) + ellipse(128, tip, 11, 9, accent, border) +
    rect(112, 64, 32, 16, 6, shade, border);
}

function drawVisor(type, traits, palette) {
  const { ink, light, accent, main } = palette;
  const screen = { ink: light, cheek: accent };
  if (type === 'lens') {
    const pupilX = 128 + traits.gaze;
    const pupilY = 124 + traits.eyeLift;
    const radius = traits.mood === 'surprised' ? 13 : 18;
    const brow = traits.mood === 'grumpy' ? line('M115 105l26 6', ink, 5) : '';
    const open = circle(pupilX, pupilY, radius, ink) + circle(pupilX - 4, pupilY - 5, 6, accent) +
      circle(pupilX + 6, pupilY + 6, 2.7, light) + brow;
    const iris = closedEye(pupilX, pupilY, traits.mood, 0, ink, 5, 13) || open;
    const face = iris + drawSmallMouth(128, 162, traits.mouth, screen, .62);
    return circle(128, 129, 48, ink) + circle(128, 127, 36, main) +
      circle(128, 127, 29, light, stroke(ink, 2.5)) +
      line('M83 109H72m100 39h12', ink, 4.5) + stretchFace(128, pupilY, traits, face);
  }
  const raised = type === 'capsule' ? 5 : 0;
  const corners = type === 'terminal' ? 12 : 28;
  const eyeY = 125 - raised + traits.eyeLift;
  const eyes = [95 + traits.gap, 161 - traits.gap].map((x, index) => {
    const cx = x + traits.gaze;
    const closed = closedEye(cx, eyeY, traits.mood, index, accent, 4.6, 9);
    if (closed) return closed;
    if (traits.mood === 'grumpy') return ellipse(cx, eyeY + 1, 6.4, 8, accent) + sternBrow(cx, eyeY - 11, index, light, 2.8, 7);
    if (traits.mood === 'surprised') return circle(cx, eyeY, 8.5, 'none', stroke(accent, 4));
    if (traits.eye === 2) return rect(cx - 7, eyeY - 9, 14, 19, 4, light);
    return ellipse(cx, eyeY, 6.4, 10, accent) + circle(cx + 1.5, eyeY - 3, 2.7, light);
  }).join('');

  const face = eyes + drawSmallMouth(128, 144 - raised, traits.mouth, screen, .78);
  return rect(65, 96 - raised, 126, 67, corners, ink) +
    line(`M78 ${111 - raised}q6-5 19-5h55`, main, 2.4) + stretchFace(128, eyeY, traits, face);
}

function drawRobot(robot, traits, palette) {
  const { main, shade, ink, light, accent } = palette;
  const border = stroke(ink, 5.6);
  const vents = Array.from({ length: 2 + traits.mark }, (_, index) => {
    const x = 114 + index * 7;
    return line(`M${x} 182v7`, ink, 2.7);
  }).join('');
  const accessories = rect(34, 112, 26, 53, 10, shade, border) + rect(196, 112, 26, 53, 10, shade, border) +
    line('M38 128v20m180-20v20', accent, 4.5);
  return drawAerial(robot.aerial, traits, palette) + accessories + path(robot.shell, main) +
    path('M202 101 Q208 151 198 174 Q189 192 165 198 L93 198 Q76 195 67 185 Q87 193 111 191 L162 191 Q189 178 188 144 L187 105Z', shade) +
    line('M76 87Q100 77 122 79', light, 4.5) + path(robot.shell, 'none', border) +
    drawVisor(robot.visor, traits, palette) + circle(90, 184, 5.7, accent, stroke(ink, 2.8)) + vents +
    circle(169, 184, 3.2, ink);
}

function drawWonder(wonder, traits, palette) {
  const { main, shade, ink, light, accent } = palette;
  const y = 128 + wonder.faceY + traits.eyeLift;
  const eyes = [97 + traits.gap, 159 - traits.gap].map((x, index) => {
    const closed = closedEye(x, y, traits.mood, index, ink, 4.7, 9);
    if (closed) return closed;
    const cx = x + traits.gaze / 2;
    const radius = traits.mood === 'surprised' ? 13 : 9.7 + traits.eye;
    const brow = traits.mood === 'grumpy' ? sternBrow(x, y - 14, index, ink, 4, 9) : '';
    return ellipse(cx, y, 7.6, radius, ink) + circle(cx + 1.8, y - 4, 2.7, light) + brow;
  }).join('');
  const glint = traits.mark % 2 === 0 ? sparkle(119 + traits.mark * 5, y - 25, 7, accent) :
    circle(121, y - 24, 3.6, accent) + circle(132, y - 25, 2.4, light);
  const spread = wonder === WONDERS.comet ? 42 : 48;
  const face = eyes + drawCheeks(y + 19, traits, palette, spread) + drawMouth(y + 17, traits.mouth, palette);
  return path(wonder.outline, main, stroke(ink, 6)) + path(wonder.shade, shade) +
    line(wonder.shine, light, 5) + glint + stretchFace(128, y, traits, face);
}

function stretchFace(x, y, traits, face) {
  const stretch = `translate(${x} ${y}) scale(${traits.faceWidth} ${traits.faceHeight}) translate(${-x} ${-y})`;
  return `<g transform="${stretch}">${face}</g>`;
}

function drawSmallMouth(x, y, mouth, palette, size) {
  return `<g transform="translate(${x} ${y}) scale(${size}) translate(-128 0)">${drawMouth(0, mouth, palette)}</g>`;
}

function drawParts(parts, palette) {
  return (parts ?? []).map(([color, outline, width, border]) => {
    if (border) return path(outline, palette[color], stroke(palette[border], width));
    if (width) return line(outline, palette[color], width);
    return path(outline, palette[color]);
  }).join('');
}

function drawExpressiveFace(face, traits, palette) {
  const [center, baseY, gap, style] = face;
  const small = style === 'small';
  const screen = style === 'screen';
  const masked = style === 'mask';
  const hasBeak = style === 'beak';
  const hasNose = style === 'nose' || masked;
  const vertical = Math.round(traits.eyeLift / 2);
  const y = baseY + vertical;
  const dy = small ? 13 : 18;
  const color = screen ? palette.accent : masked ? palette.light : palette.ink;
  const xGap = gap + Math.round(traits.gap / 2);
  const eyes = [center - xGap, center + xGap].map((x, index) => {
    const width = small ? 6.1 : 8.6;
    const closed = closedEye(x, y, traits.mood, index, color, small ? 3.2 : 4.7, width);
    if (closed) return closed;

    const cx = x + traits.gaze / 2;
    const eyeWidth = small ? 4.1 : 6.7;
    const eyeHeight = eyeWidth * (traits.mood === 'surprised' ? 1.6 : 1.25);
    const round = masked || style === 'frog';
    const gleam = masked ? circle(cx, y + 1.7, eyeWidth * .58, palette.ink) :
      circle(cx + 1.2, y - 1.8, small ? 1.1 : 2, palette.light);
    const eye = ellipse(cx, y, eyeWidth + (round ? 2.2 : 0), eyeHeight + (round ? 2 : 0), color,
      style === 'frog' ? stroke(palette.light, 4.6) : '');
    const brow = traits.mood === 'grumpy' ? sternBrow(x, y - eyeHeight - 4, index, color, small ? 2.5 : 3.8, width) : '';
    return eye + gleam + brow;
  }).join('');

  const cheeks = !screen && !small ? [center - gap - 11, center + gap + 11].map(x => {
    const radius = 3.5 + traits.cheeks;
    return ellipse(x, y + 16, radius + 1.5, radius * .57, palette.cheek);
  }).join('') : '';
  const nose = hasBeak ? path('M120 0q8-4 16 0l-8 12Z', palette.accent, stroke(palette.ink, 2.5)) :
    hasNose ? path('M120 0q8-3 16 0-3 8-8 8t-8-8Z', palette.ink) : '';
  const snout = nose ? `<g transform="translate(${center - 128} ${y + 12})">${nose}</g>` : '';
  const mouthColor = screen ? { ink: palette.light, cheek: palette.accent } : palette;
  const mouthY = y + dy + (hasBeak || hasNose ? 7 : 0);
  const expression = eyes + cheeks + snout + drawSmallMouth(center, mouthY, traits.mouth, mouthColor, small ? .56 : .75);
  return stretchFace(center, y, traits, expression);
}

function drawProfileEye({ x, y, facesRight }, traits, palette) {
  const eyeX = x + Math.round(traits.gaze / 2);
  const eyeY = y + Math.round(traits.eyeLift / 2);
  const { ink, light } = palette;
  const eyelid = closedEye(eyeX, eyeY, traits.mood, 0, ink, 3.8, 7);
  if (eyelid) return eyelid;

  const surprised = traits.mood === 'surprised';
  const width = (surprised ? 7.4 : 5.7) * traits.faceWidth;
  const height = (surprised ? 10.1 : 7.6) * traits.faceHeight;
  const gleamX = eyeX + (facesRight ? 1.6 : -1.6);
  const brow = traits.mood === 'grumpy' ? sternBrow(eyeX, eyeY - height - 5, facesRight ? 0 : 1, ink, 3.3, 8) : '';
  return ellipse(eyeX, eyeY, width, height, ink) + circle(gleamX, eyeY - 2.4, 1.9, light) + brow;
}

function drawBlueprint(definition, traits, palette) {
  const { profile, fill = 'main', behind, parts, face, profileEye } = definition;
  const expression = profileEye ? drawProfileEye(profileEye, traits, palette) : drawExpressiveFace(face, traits, palette);
  return drawParts(behind, palette) + path(profile, palette[fill]) + drawParts(parts, palette) +
    line(profile, palette.ink, 5.6) + expression;
}

const ORIGINAL_DRAWINGS = { animal: drawAnimal, robot: drawRobot, wonder: drawWonder };

function entriesFor(kind) {
  if (kind === 'auto') return CATALOG;
  const entries = CHARACTERS_BY_FAMILY.get(kind);
  if (!entries) {
    throw new RangeError(`Недопустимое семейство. Допустимые значения — auto, ${[...CHARACTERS_BY_FAMILY.keys()].join(', ')}.`);
  }
  return entries;
}

/**
 * Возвращает идентификатор, русское название и семейство каждого персонажа.
 * @param {AvatarKind} [kind='auto']
 * @returns {{id: string, name: string, kind: AvatarKind}[]}
 */
export function listCharacters(kind = 'auto') {
  return entriesFor(kind).map(entry => ({ ...entry }));
}

/**
 * Возвращает русские названия и количество персонажей в каждом семействе.
 * @returns {{id: string, name: string, count: number}[]}
 */
export function listFamilies() {
  return Array.from(CHARACTERS_BY_FAMILY, ([id, entries]) => ({
    id, name: FAMILY_NAMES[id], count: entries.length
  }));
}

function chooseCharacter(kind, character, key) {
  const candidates = entriesFor(kind);
  if (character === 'auto') return candidates[randomStream(key, `${kind}/character`)(candidates.length)];
  const chosen = CHARACTERS.get(character);
  if (!chosen) throw new RangeError('Неизвестный персонаж. Допустимые идентификаторы возвращает listCharacters().');
  if (kind !== 'auto' && chosen.kind !== kind) throw new RangeError('Выбранный персонаж относится к другому семейству.');
  return chosen;
}

/**
 * @typedef {'auto' | 'animal' | 'robot' | 'wonder' | 'dino' | 'sea' | 'food' | 'space' |
 *   'plant' | 'bug' | 'object' | 'vehicle' | 'music'} AvatarKind
 */

/**
 * @typedef {object} AvatarOptions
 * @property {string | number} [seed='ликокод'] Ключ. Число приводится к строке.
 * @property {AvatarKind} [kind='auto'] Семейство персонажа.
 * @property {string} [character='auto'] Идентификатор персонажа из listCharacters().
 * @property {'auto' | 'smile' | 'wink' | 'sleepy' | 'surprised' | 'grumpy'} [mood='auto'] Мимика.
 * @property {'auto' | 'apricot' | 'lime' | 'lilac' | 'lagoon' | 'rose' | 'sky' | 'honey' | 'graphite'} [palette='auto'] Палитра.
 * @property {'rounded' | 'circle' | 'square' | 'transparent'} [frame='rounded'] Форма фона.
 * @property {number} [size=256] Целый размер от 1 до 4096 пикселей.
 */

/**
 * Создаёт SVG и возвращает фактически выбранные настройки.
 * @param {AvatarOptions} [options]
 * @returns {{ svg: string, kind: AvatarKind, character: string, name: string, mood: string, palette: string, frame: string }}
 */
export function createAvatar({
  seed = 'ликокод', kind = 'auto', character = 'auto', mood = 'auto', palette = 'auto',
  frame = 'rounded', size = 256
} = {}) {
  if (typeof seed !== 'string' && !Number.isFinite(seed)) {
    throw new TypeError('Ключ должен быть строкой или конечным числом.');
  }
  if (!Number.isInteger(size) || size < 1 || size > 4096) {
    throw new RangeError('Размер должен быть целым числом от 1 до 4096.');
  }

  const key = String(seed);
  const chosen = chooseCharacter(kind, character, key);
  const selectedPalette = pickOption(palette, PALETTE_IDS, 'palette', randomStream(key, 'palette'));
  const selectedMood = pickOption(mood, MOODS, 'mood', randomStream(key, 'mood'));
  const selectedFrame = pickOption(frame, FRAMES, 'frame');
  const definition = FAMILIES[chosen.kind][chosen.id];
  const colors = PALETTES[selectedPalette];
  const traits = getTraits(randomStream(key, `${chosen.id}/traits`), selectedMood);
  const background = drawBackground(selectedFrame, colors, randomStream(key, 'background'));
  const transform = `translate(${traits.shiftX} ${traits.shiftY}) rotate(${traits.tilt} 128 126) ` +
    `translate(128 126) scale(${traits.scale}) translate(-128 -126)`;
  const draw = definition.profile ? drawBlueprint : ORIGINAL_DRAWINGS[chosen.kind];
  const figure = draw(definition, traits, colors);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" role="img" width="${size}" height="${size}" viewBox="0 0 256 256">\n` +
    `<title>${definition.name}</title>\n${background}\n<g data-layer="character" transform="${transform}">${figure}</g>\n</svg>`;

  return {
    svg, kind: chosen.kind, character: chosen.id, name: chosen.name, mood: selectedMood,
    palette: selectedPalette, frame: selectedFrame
  };
}

/** @param {AvatarOptions} [options] @returns {string} */
export function generateAvatar(options) {
  return createAvatar(options).svg;
}
