const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

function crc32(buf) {
  let table = new Uint32Array(256);
  for (let i = 0; i < 256; i++) {
    let c = i;
    for (let k = 0; k < 8; k++) {
      c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
    }
    table[i] = c;
  }
  let crc = -1;
  for (let i = 0; i < buf.length; i++) {
    crc = table[(crc ^ buf[i]) & 0xff] ^ (crc >>> 8);
  }
  return (crc ^ -1) >>> 0;
}

function makePng(width, height, getPixel) {
  const rowBytes = width * 4;
  const raw = Buffer.alloc(height * (rowBytes + 1));
  let offset = 0;
  for (let y = 0; y < height; y++) {
    raw[offset++] = 0; // Filter 0
    for (let x = 0; x < width; x++) {
      const [r, g, b, a] = getPixel(x, y);
      raw[offset++] = r;
      raw[offset++] = g;
      raw[offset++] = b;
      raw[offset++] = a;
    }
  }
  const idatData = zlib.deflateSync(raw, { level: 9 });

  const makeChunk = (type, data) => {
    const len = Buffer.alloc(4);
    len.writeUInt32BE(data.length, 0);
    const typeBuf = Buffer.from(type, 'ascii');
    const crcBuf = Buffer.alloc(4);
    const toCrc = Buffer.concat([typeBuf, data]);
    crcBuf.writeUInt32BE(crc32(toCrc), 0);
    return Buffer.concat([len, typeBuf, data, crcBuf]);
  };

  const sig = Buffer.from([0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A]);
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8;
  ihdr[9] = 6; // RGBA
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;

  return Buffer.concat([
    sig,
    makeChunk('IHDR', ihdr),
    makeChunk('IDAT', idatData),
    makeChunk('IEND', Buffer.alloc(0))
  ]);
}

function distToSegment(px, py, x1, y1, x2, y2) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const lenSq = dx * dx + dy * dy;
  if (lenSq === 0) return Math.hypot(px - x1, py - y1);
  let t = ((px - x1) * dx + (py - y1) * dy) / lenSq;
  t = Math.max(0, Math.min(1, t));
  const projX = x1 + t * dx;
  const projY = y1 + t * dy;
  return Math.hypot(px - projX, py - projY);
}

/**
 * Exact Orthodox 8-point Cross from CathedralTopBar.tsx
 * viewBox: 0 0 18 22 (cx = 9, cy = 11)
 *
 * Line 1 (Vertical): (9, 1.5) to (9, 20.5), strokeWidth = 1.7 (r = 0.85)
 * Line 2 (Titulus): (5.5, 4.5) to (12.5, 4.5), strokeWidth = 1.5 (r = 0.75)
 * Line 3 (Patibulum): (2.5, 9) to (15.5, 9), strokeWidth = 1.7 (r = 0.85)
 * Line 4 (Footrest): (5, 14.2) to (13, 16.8), strokeWidth = 1.5 (r = 0.75)
 */
function getCrossSDF(x, y, scale, cx, cy) {
  const u = 9.0 + (x - cx) / scale;
  const v = 11.0 + (y - cy) / scale;

  const d1 = distToSegment(u, v, 9.0, 1.5, 9.0, 20.5) - 0.85;
  const d2 = distToSegment(u, v, 5.5, 4.5, 12.5, 4.5) - 0.75;
  const d3 = distToSegment(u, v, 2.5, 9.0, 15.5, 9.0) - 0.85;
  const d4 = distToSegment(u, v, 5.0, 14.2, 13.0, 16.8) - 0.75;

  return Math.min(d1, d2, d3, d4);
}

function crossAlpha(x, y, scale, cx, cy, aa = 1.2) {
  const distUnits = getCrossSDF(x, y, scale, cx, cy);
  const distPx = distUnits * scale;
  if (distPx <= -aa) return 1.0;
  if (distPx >= aa) return 0.0;
  return (aa - distPx) / (2 * aa);
}

function roundedRectSDF(x, y, w, h, r, cx, cy) {
  const hw = w / 2;
  const hh = h / 2;
  const qx = Math.abs(x - cx) - (hw - r);
  const qy = Math.abs(y - cy) - (hh - r);
  if (qx <= 0 && qy <= 0) {
    return Math.max(qx, qy) - r;
  }
  if (qx > 0 && qy > 0) {
    return Math.hypot(qx, qy) - r;
  }
  return Math.max(qx, qy) - r;
}

function roundedRectAlpha(x, y, w, h, r, cx, cy, aa = 1.2) {
  const d = roundedRectSDF(x, y, w, h, r, cx, cy);
  if (d <= -aa) return 1.0;
  if (d >= aa) return 0.0;
  return (aa - d) / (2 * aa);
}

// Brand Colors
const GOLD = [212, 175, 55];       // #D4AF37 (Byzantine Gold accent)
const SOFT_WHITE = [243, 239, 231]; // #F3EFE7 (Light theme background / Warm Alabaster)
const PURE_WHITE = [255, 255, 255]; // For monochrome icon

// 1. icon.png (1024x1024)
// Solid Byzantine Gold fill with Soft White Cross centered
console.log('Generating assets/icon.png...');
const iconPng = makePng(1024, 1024, (x, y) => {
  // Cross height = 20.7 units * 32 scale = ~662px (~65% of canvas)
  const a = crossAlpha(x, y, 32, 512, 512, 1.4);
  const r = Math.round(GOLD[0] * (1 - a) + SOFT_WHITE[0] * a);
  const g = Math.round(GOLD[1] * (1 - a) + SOFT_WHITE[1] * a);
  const b = Math.round(GOLD[2] * (1 - a) + SOFT_WHITE[2] * a);
  return [r, g, b, 255];
});
fs.writeFileSync('assets/icon.png', iconPng);

// 2. android-icon-background.png (1024x1024)
// Solid Byzantine Gold
console.log('Generating assets/android-icon-background.png...');
const bgPng = makePng(1024, 1024, () => [GOLD[0], GOLD[1], GOLD[2], 255]);
fs.writeFileSync('assets/android-icon-background.png', bgPng);

// 3. android-icon-foreground.png (1024x1024)
// Transparent with Soft White Cross comfortably within 66% Android Adaptive Icon safe circle (diameter 675px, radius 338px)
console.log('Generating assets/android-icon-foreground.png...');
const fgPng = makePng(1024, 1024, (x, y) => {
  // scale 25 -> Cross height 20.7 * 25 = 517.5px. Max distance from center = 259px < 338px
  const a = crossAlpha(x, y, 25, 512, 512, 1.4);
  return [SOFT_WHITE[0], SOFT_WHITE[1], SOFT_WHITE[2], Math.round(a * 255)];
});
fs.writeFileSync('assets/android-icon-foreground.png', fgPng);

// 4. android-icon-monochrome.png (1024x1024)
// Pure white for Material You themed icons
console.log('Generating assets/android-icon-monochrome.png...');
const monoPng = makePng(1024, 1024, (x, y) => {
  const a = crossAlpha(x, y, 25, 512, 512, 1.4);
  return [PURE_WHITE[0], PURE_WHITE[1], PURE_WHITE[2], Math.round(a * 255)];
});
fs.writeFileSync('assets/android-icon-monochrome.png', monoPng);

// 5. splash-icon.png (512x512)
// The new logo: Gold rounded badge with Soft White Cross, transparent background
console.log('Generating assets/splash-icon.png...');
const splashPng = makePng(512, 512, (x, y) => {
  // Badge 280x280, radius 76px (27% corner radius like CathedralTopBar badge)
  const badgeA = roundedRectAlpha(x, y, 280, 280, 76, 256, 256, 1.4);
  if (badgeA === 0) return [0, 0, 0, 0];

  // Inside badge: Cross scaled to height ~186px (scale 9.0)
  const crossA = crossAlpha(x, y, 9.0, 256, 256, 1.2);
  const r = Math.round(GOLD[0] * (1 - crossA) + SOFT_WHITE[0] * crossA);
  const g = Math.round(GOLD[1] * (1 - crossA) + SOFT_WHITE[1] * crossA);
  const b = Math.round(GOLD[2] * (1 - crossA) + SOFT_WHITE[2] * crossA);
  return [r, g, b, Math.round(badgeA * 255)];
});
fs.writeFileSync('assets/splash-icon.png', splashPng);

// 6. favicon.png (64x64)
console.log('Generating assets/favicon.png...');
const faviconPng = makePng(64, 64, (x, y) => {
  const a = crossAlpha(x, y, 2.0, 32, 32, 0.8);
  const r = Math.round(GOLD[0] * (1 - a) + SOFT_WHITE[0] * a);
  const g = Math.round(GOLD[1] * (1 - a) + SOFT_WHITE[1] * a);
  const b = Math.round(GOLD[2] * (1 - a) + SOFT_WHITE[2] * a);
  return [r, g, b, 255];
});
fs.writeFileSync('assets/favicon.png', faviconPng);

// 7. Generate Android splashscreen_logo.png for all densities
const splashDensities = [
  { dir: 'android/app/src/main/res/drawable-mdpi', size: 288, badge: 158, r: 43, scale: 5.1 },
  { dir: 'android/app/src/main/res/drawable-hdpi', size: 432, badge: 236, r: 64, scale: 7.6 },
  { dir: 'android/app/src/main/res/drawable-xhdpi', size: 576, badge: 315, r: 85, scale: 10.1 },
  { dir: 'android/app/src/main/res/drawable-xxhdpi', size: 864, badge: 472, r: 128, scale: 15.2 },
  { dir: 'android/app/src/main/res/drawable-xxxhdpi', size: 1152, badge: 630, r: 170, scale: 20.3 },
];

splashDensities.forEach(({ dir, size, badge, r: cr, scale }) => {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  console.log(`Generating ${dir}/splashscreen_logo.png (${size}x${size})...`);
  const c = size / 2;
  const p = makePng(size, size, (x, y) => {
    const badgeA = roundedRectAlpha(x, y, badge, badge, cr, c, c, 1.4);
    if (badgeA === 0) return [0, 0, 0, 0];
    const crossA = crossAlpha(x, y, scale, c, c, 1.2);
    const red = Math.round(GOLD[0] * (1 - crossA) + SOFT_WHITE[0] * crossA);
    const grn = Math.round(GOLD[1] * (1 - crossA) + SOFT_WHITE[1] * crossA);
    const blu = Math.round(GOLD[2] * (1 - crossA) + SOFT_WHITE[2] * crossA);
    return [red, grn, blu, Math.round(badgeA * 255)];
  });
  fs.writeFileSync(path.join(dir, 'splashscreen_logo.png'), p);
});

// 8. Generate Android mipmap app launcher icons for all densities
const mipmapDensities = [
  { dir: 'android/app/src/main/res/mipmap-mdpi', iconSize: 48, adaptiveSize: 108 },
  { dir: 'android/app/src/main/res/mipmap-hdpi', iconSize: 72, adaptiveSize: 162 },
  { dir: 'android/app/src/main/res/mipmap-xhdpi', iconSize: 96, adaptiveSize: 216 },
  { dir: 'android/app/src/main/res/mipmap-xxhdpi', iconSize: 144, adaptiveSize: 324 },
  { dir: 'android/app/src/main/res/mipmap-xxxhdpi', iconSize: 192, adaptiveSize: 432 },
];

mipmapDensities.forEach(({ dir, iconSize, adaptiveSize }) => {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  console.log(`Generating Android launcher icons for ${dir}...`);

  // Remove obsolete webp files to prevent duplicate resource collisions in AAPT2
  ['ic_launcher.webp', 'ic_launcher_round.webp', 'ic_launcher_background.webp', 'ic_launcher_foreground.webp', 'ic_launcher_monochrome.webp'].forEach(f => {
    const p = path.join(dir, f);
    if (fs.existsSync(p)) fs.unlinkSync(p);
  });

  const cIcon = iconSize / 2;
  const iconScale = (iconSize * 0.65) / 20.7;

  // ic_launcher.png (Squircle / rounded rectangle)
  const icLauncher = makePng(iconSize, iconSize, (x, y) => {
    const badgeA = roundedRectAlpha(x, y, iconSize, iconSize, iconSize * 0.24, cIcon, cIcon, 1.0);
    if (badgeA === 0) return [0, 0, 0, 0];
    const a = crossAlpha(x, y, iconScale, cIcon, cIcon, 0.9);
    const r = Math.round(GOLD[0] * (1 - a) + SOFT_WHITE[0] * a);
    const g = Math.round(GOLD[1] * (1 - a) + SOFT_WHITE[1] * a);
    const b = Math.round(GOLD[2] * (1 - a) + SOFT_WHITE[2] * a);
    return [r, g, b, Math.round(badgeA * 255)];
  });
  fs.writeFileSync(path.join(dir, 'ic_launcher.png'), icLauncher);

  // ic_launcher_round.png (Circular)
  const icRound = makePng(iconSize, iconSize, (x, y) => {
    const d = Math.hypot(x - cIcon, y - cIcon) - cIcon;
    const circleA = d <= -0.8 ? 1.0 : (d >= 0.8 ? 0.0 : (0.8 - d) / 1.6);
    if (circleA === 0) return [0, 0, 0, 0];
    const a = crossAlpha(x, y, iconScale * 0.92, cIcon, cIcon, 0.9);
    const r = Math.round(GOLD[0] * (1 - a) + SOFT_WHITE[0] * a);
    const g = Math.round(GOLD[1] * (1 - a) + SOFT_WHITE[1] * a);
    const b = Math.round(GOLD[2] * (1 - a) + SOFT_WHITE[2] * a);
    return [r, g, b, Math.round(circleA * 255)];
  });
  fs.writeFileSync(path.join(dir, 'ic_launcher_round.png'), icRound);

  // ic_launcher_background.png (Solid Gold)
  const icBg = makePng(adaptiveSize, adaptiveSize, () => [GOLD[0], GOLD[1], GOLD[2], 255]);
  fs.writeFileSync(path.join(dir, 'ic_launcher_background.png'), icBg);

  // ic_launcher_foreground.png (Soft White Cross within safe circle)
  const cAdapt = adaptiveSize / 2;
  const adaptScale = (adaptiveSize * 0.50) / 20.7;
  const icFg = makePng(adaptiveSize, adaptiveSize, (x, y) => {
    const a = crossAlpha(x, y, adaptScale, cAdapt, cAdapt, 1.0);
    return [SOFT_WHITE[0], SOFT_WHITE[1], SOFT_WHITE[2], Math.round(a * 255)];
  });
  fs.writeFileSync(path.join(dir, 'ic_launcher_foreground.png'), icFg);

  // ic_launcher_monochrome.png (Pure White Cross)
  const icMono = makePng(adaptiveSize, adaptiveSize, (x, y) => {
    const a = crossAlpha(x, y, adaptScale, cAdapt, cAdapt, 1.0);
    return [PURE_WHITE[0], PURE_WHITE[1], PURE_WHITE[2], Math.round(a * 255)];
  });
  fs.writeFileSync(path.join(dir, 'ic_launcher_monochrome.png'), icMono);
});

console.log('App icons and splash screens successfully generated!');
