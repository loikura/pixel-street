const stage = document.querySelector('.ratings-night-market');
const page = document.querySelector('.ratings-page');
const canvas = stage?.querySelector('canvas');
const ctx = canvas?.getContext('2d');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const compactLayout = matchMedia('(max-width: 49.99rem)');

const cyan = '#64f7ee';
const violet = '#a580f7';
const districtWidth = 56;
const districtRoad = 145;
const pink = '#fd62bf';

const letters = {
  A: [2, 5, 7, 5, 5], L: [4, 4, 4, 4, 7], P: [7, 5, 7, 4, 4], Y: [5, 5, 2, 2, 2],
};

const particles = Array.from({ length: 38 }, () => ({
  x: Math.random(),
  y: Math.random(),
  speed: 49 + Math.random() * 65,
}));

function block(color, x, y, w, h) {
  ctx.fillStyle = color;
  ctx.fillRect(x, y, w, h);
}

function glow(color, x, y, radius, amount) {
  const light = ctx.createRadialGradient(x, y, 0, x, y, radius);
  light.addColorStop(0, color);
  light.addColorStop(1, color + '00');
  ctx.globalAlpha = amount;
  block(light, x - radius, y - radius, radius * 2, radius * 2);
  ctx.globalAlpha = 1;
}

async function loadImage(file) {
  const image = new Image();
  image.src = file.startsWith('/') ? file : '/media/ratings-market/' + file;
  await image.decode();
  return image;
}

function drawStrip(image, y, offset, height = image.height) {
  const xStart = -(Math.floor(offset) % image.width + image.width) % image.width;
  for (let x = xStart; x < canvas.width; x += image.width) {
    ctx.drawImage(image, x, y, image.width, height);
  }
}

function drawTag(word, x, y, color, darkColor) {
  ctx.save();
  ctx.translate(x, y);
  ctx.transform(1, -.19, -.16, 1, 0, 0);
  const columns = Array.from(word, letter => letters[letter]);
  for (const [index, glyph] of columns.entries()) {
    for (const [row, bits] of glyph.entries()) {
      for (let column = 0; column < 3; column++) {
        if (bits & (4 >> column)) {
          const left = index * 8 + column * 2;
          block(darkColor, left - 1, row * 2 - 1, 5, 5);
        }
      }
    }
  }
  for (const [index, glyph] of columns.entries()) {
    for (const [row, bits] of glyph.entries()) {
      for (let column = 0; column < 3; column++) {
        if (bits & (4 >> column)) block(color, index * 8 + column * 2, row * 2, 2, 2);
      }
    }
  }
  block(color, 2, 12, word.length * 8 - 4, 1);
  block(color, 4, 10, 1, 6);
  block(color, word.length * 8 - 6, 10, 1, 5);
  ctx.restore();
}

function drawRestaurantSign(time, gentle) {
  // The foreground origin in the left district is source x=237, with its road at y=164.
  const x = 2;
  const y = districtRoad - 51;
  const cycle = time % 4.2;
  const power = gentle ? .59 + .37 * Math.cos(time * 2.6) : cycle > 1.05 && cycle < 1.57 ? .13 : 1;

  ctx.save();
  glow('#fa5249', x + 26, y + 3, 27, power * .38);
  ctx.globalAlpha = (1 - power) * .83;
  block('#170d24', x, y, 53, 7);
  ctx.restore();
}

function drawVendor(off, on, x, y, time, gentle) {
  const cycle = (time + 1.6) % 4;
  const power = gentle ? .54 + .44 * Math.cos(time * 2.4) : cycle < .72 ? 0 : 1;
  glow('#63caff', x + 7, y + 12, 22, power * .39);
  ctx.drawImage(off, 23, 14, 54, 86, x, y, 14, 22);
  ctx.globalAlpha = power;
  ctx.drawImage(on, 23, 14, 54, 86, x, y, 14, 22);
  ctx.globalAlpha = 1;
}

function drawWallPaint(time) {
  const flecks = [[3,11],[7,20],[4,36],[47,8],[51,16],[48,29],[11,81],[51,88],[7,92],[48,105],[4,111],[44,126]];
  for (const [i, [x, y]] of flecks.entries()) {
    block(i % 3 ? '#695275' : '#c181a2', x, y, i % 3 ? 1 : 2, i % 4 ? 1 : 2);
  }
  block('#74604a', 6, 24, 2, 2);
  block('#74604a', 7, 26, 6, 1);
  block('#74604a', 13, 27, 5, 1);
  block('#74604a', 18, 26, 2, 2);
  block('#93805b', 8, 22, 2, 1);
  block('#93805b', 11, 19, 1, 3);
  block('#93805b', 15, 21, 2, 2);
  for (let i = 0; i < 5; i++) {
    const x = 38 + (i % 2) * 4;
    block(i % 2 ? '#826b9f' : '#91897a', x, 100 + i * 3, 4, 3);
  }
  ctx.globalAlpha = .55 + .23 * Math.sin(time * 2.2);
  block('#fd62bf', 49, 89, 1, 6);
  block('#fd62bf', 46, 92, 7, 1);
  ctx.globalAlpha = 1;
}

function drawPortrait(portrait, time, gentle) {
  const pulse = .67 + .30 * Math.cos(time * (gentle ? 1.6 : 3));
  const accent = '#64eedf';
  glow(accent, 28, 52, 34, .26 + .32 * pulse);
  block('#181527', 3, 32, 51, 37);
  block('#5a415f', 4, 33, 49, 3);
  block('#0b1925', 6, 37, 43, 27);
  block('#2a4260', 6, 62, 43, 2);
  block('#272937', 6, 69, 7, 3);
  block('#272937', 45, 69, 7, 3);

  ctx.globalAlpha = pulse;
  block('#136473', 8, 39, 19, 22);
  if (portrait) ctx.drawImage(portrait, 57, 201, 67, 86, 8, 39, 19, 22);
  block(accent, 49, 37, 1, 26);
  block(accent, 7, 38, 42, 1);
  ctx.globalAlpha = 1;

  for (let row = 0; row < 4; row++) {
    const shift = Math.round((.5 + .5 * Math.sin(time * 2.8 + row * .95)) * 10);
    block('#223147', 31, 42 + row * 5, 15, 2);
    block(row % 2 ? violet : accent, 31, 42 + row * 5, 3 + shift, 2);
  }
  if (!gentle) {
    const scan = 39 + Math.floor(time * 15) % 22;
    block('#a3ffed70', 8, scan, 39, 1);
  }
}

function drawCatSign(time, gentle) {
  const cycle = time % 6;
  const color = cycle < 3 ? pink : cyan;
  const pulse = .72 + .24 * Math.sin(time * 2.3);
  glow(color, 28, 51, 37, .23 + .36 * pulse);
  block('#292139', 7, 30, 43, 39);
  block('#15152b', 9, 33, 39, 32);
  block('#534267', 8, 31, 41, 2);
  block('#534267', 8, 67, 41, 1);
  ctx.globalAlpha = pulse;
  block(color, 10, 36, 8, 1);
  block(color, 40, 36, 6, 1);
  block(color, 11, 62, 35, 1);

  const ears = [0b1100000000011, 0b1110000000111, 0b1011111111101, 0b1000000000001,
    0b1000000000001, 0b1000000000001, 0b1000000000001, 0b0100000000010, 0b0011111111100];
  for (const [row, bits] of ears.entries()) {
    for (let col = 0; col < 13; col++) {
      if (bits & (1 << col)) block(color, 15 + col * 2, 39 + row * 2, 2, 2);
    }
  }
  const blink = cycle % 3 > 2.43;
  block('#faffda', 21, 49, 3, blink ? 1 : 4);
  block('#faffda', 33, 49, 3, blink ? 1 : 4);
  block(color, 27, 54, 3, 1);
  ctx.globalAlpha = 1;

  const runner = Math.floor((time * (gentle ? 10 : 24)) % 38);
  block(color, 10 + runner, 67, 2, 1);
}

function drawShuttle(center, road, gutter, time, gentle) {
  if (gutter < 28) return;
  const hover = gentle ? 0 : Math.sin(time * 1.35);
  const x = Math.round(center - 10 + Math.min(18, gutter / 4) * hover);
  const y = Math.round(road * .29 + hover * 5);
  const light = .54 + .39 * Math.sin(time * 3);
  block('#46365e', x + 5, y, 10, 2);
  block('#735b8a', x + 8, y - 3, 8, 3);
  block('#231c3b', x, y + 2, 21, 3);
  block('#be99d9', x + 15, y + 1, 4, 2);
  glow(pink, x + 2, y + 4, 15, light * .31);
  ctx.globalAlpha = light;
  block(pink, x, y + 4, 4, 1);
  block(cyan, x + 18, y + 3, 3, 1);
  ctx.globalAlpha = 1;
}

function drawGroundLight(x, road, color, time, gentle) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, road, districtWidth, 34);
  ctx.clip();
  glow(color, x + 26, road + 1, 40, .32 + .13 * Math.sin(time * 2));
  for (let i = 0; i < 8; i++) {
    const wave = Math.sin(time * 4 + i * .84);
    ctx.globalAlpha = (.28 - i * .016) * (.55 + .45 * wave);
    const jitter = gentle ? 0 : Math.round(wave * (2 + i));
    block(color, x + 8 + jitter, road + 3 + i * 3, 14 + i * 3, 1);
  }
  ctx.restore();
}

function drawRain(width, height, time, left, right) {
  ctx.fillStyle = '#9ac7f35a';
  for (const drop of particles) {
    const x = Math.floor((drop.x * width + time * 14) % width);
    if (x > left && x < right) continue;
    const y = Math.floor((drop.y * height + time * drop.speed) % height);
    ctx.fillRect(x, y, 1, 7);
    ctx.fillRect(x + 1, y + 7, 1, 2);
  }
}

async function start() {
  if (!ctx || !page) return;
  const [far, middle, facade, vendorOn, vendorOff, portrait] = await Promise.all([
    loadImage('far-buildings.png'),
    loadImage('back-buildings.png'),
    loadImage('foreground.png'),
    loadImage('vendor-on.png'),
    loadImage('vendor-off.png'),
    loadImage('/media/ratings-neon-skyline.webp').catch(() => null),
  ]);

  let layout;
  let frame;
  let lastDraw = -Infinity;
  const began = performance.now();

  function measure() {
    const { width, height, left, right } = stage.getBoundingClientRect();
    const compact = compactLayout.matches;
    const resolution = compact ? 1.8 : Math.max(2.4, Math.min(4, width / 490));
    canvas.width = Math.max(1, Math.round(width / resolution));
    canvas.height = Math.max(1, Math.round(height / resolution));
    ctx.imageSmoothingEnabled = false;
    const ratio = canvas.width / Math.max(1, width);
    const ranking = page.getBoundingClientRect();
    const gutterLeft = compact ? canvas.width / 2 : Math.max(1, (ranking.left - left) * ratio);
    const gutterRight = compact ? canvas.width / 2 : Math.max(1, (right - ranking.right) * ratio);
    const road = Math.round(canvas.height * (compact ? .93 : .79));
    const sky = ctx.createLinearGradient(0, 0, 0, canvas.height);
    sky.addColorStop(0, '#100923');
    sky.addColorStop(.72, '#070d25');
    sky.addColorStop(1, '#100f22');
    const streetFade = ctx.createLinearGradient(0, road + 6, 0, road + 29);
    streetFade.addColorStop(0, '#100f2200');
    streetFade.addColorStop(1, '#100f22');
    layout = { compact, gutterLeft, gutterRight, road, sky, streetFade };
  }

  function render(now) {
    if (!layout) measure();
    const { compact, gutterLeft, gutterRight, road, sky, streetFade } = layout;
    const { width, height } = canvas;
    const gentle = reducedMotion.matches;
    const time = Math.max(0, now - began) / 1000;
    const pacing = time * (gentle ? .62 : 1);
    const streetTop = road - 164;
    const foregroundOffset = Math.round(265 - gutterLeft / 2);
    block(sky, 0, 0, width, height);
    drawStrip(far, 0, 32 + (gentle ? 0 : 6 * Math.sin(time / 4)), road);
    drawStrip(middle, streetTop - 13, 86 + (gentle ? 0 : 4 * Math.sin(time / 3)));
    drawStrip(facade, streetTop, foregroundOffset);

    block('#11102c56', 0, 0, width, height);
    if (!compact) block(streetFade, 0, road + 6, width, height - road - 6);
    glow('#7f40ee', gutterLeft / 2, road * .52, 94, .2);
    glow('#d830a9', width - gutterRight / 2, road * .64, 92, .24);

    function drawDistrict(start, gutter, sourceX, drawProps) {
      const size = Math.min(1.32, (gutter - 6) / 60, compact ? height / 115 : road / 155);
      if (size < .25) return;
      const x = Math.round(start + (gutter - districtWidth * size) / 2);
      const y = Math.round(compact ? -12 * size : road - districtRoad * size);
      ctx.save();
      ctx.beginPath();
      ctx.rect(start, 0, gutter, height);
      ctx.clip();
      ctx.translate(x, y);
      ctx.scale(size, size);

      // The facade and every attachment use the same street coordinate space.
      const edge = Math.floor((-start + x) / size);
      const tile = Math.ceil((edge - sourceX) / facade.width);
      const first = -sourceX - tile * facade.width;
      for (let localX = first; localX < (start + gutter - x) / size; localX += facade.width) {
        ctx.drawImage(facade, localX, districtRoad - 164);
      }
      block('#11102c56', -edge, districtRoad - 164, gutter / size + 1, facade.height);
      drawProps();
      ctx.restore();
    }

    drawDistrict(0, gutterLeft, 237, () => {
      drawRestaurantSign(pacing, gentle);
      drawPortrait(portrait, pacing, gentle);
      if (!compact) drawGroundLight(0, districtRoad, cyan, pacing, gentle);
    });

    drawDistrict(width - gutterRight, gutterRight, 159, () => {
      drawWallPaint(pacing + 1);
      drawCatSign(pacing, gentle);
      drawTag('PLAY', 10, 94, '#efa5c9', '#58264b');
      drawVendor(vendorOff, vendorOn, 37, 114, pacing, gentle);
      if (!compact) drawGroundLight(0, districtRoad, pink, pacing + .7, gentle);
    });

    if (!compact) drawShuttle(width - gutterRight / 2, road, gutterRight, pacing, gentle);
    if (!gentle) drawRain(width, height, time, gutterLeft, width - gutterRight);
  }

  function draw(now) {
    if (now - lastDraw >= (reducedMotion.matches ? 105 : 57)) {
      render(now);
      lastDraw = now;
    }
    frame = requestAnimationFrame(draw);
  }

  function sync() {
    cancelAnimationFrame(frame);
    if (document.hidden || document.documentElement.dataset.routeCut) return;
    if (reducedMotion.matches) render(performance.now());
    else frame = requestAnimationFrame(draw);
  }

  const resize = new ResizeObserver(() => {
    measure();
    render(performance.now());
  });
  resize.observe(stage);
  resize.observe(page);
  render(performance.now());
  stage.toggleAttribute('data-rendered', true);
  document.addEventListener('visibilitychange', sync);
  document.addEventListener('yorunote:route', sync);
  reducedMotion.addEventListener('change', sync);
  addEventListener('pagehide', () => cancelAnimationFrame(frame));
  addEventListener('pageshow', event => { if (event.persisted) sync(); });
  sync();
}

start().catch(() => {
  // Keep the skyline visible if a scene asset is unavailable.
});
