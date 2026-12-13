import fs from 'node:fs';
import zlib from 'node:zlib';

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c ^= buf[i];
    for (let k = 0; k < 8; k++) {
      c = (c >>> 1) ^ (c & 1 ? 0xedb88320 : 0);
    }
  }
  return (c ^ 0xffffffff) >>> 0;
}

function makeChunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const t = Buffer.from(type, 'ascii');
  const crcBuf = Buffer.concat([t, data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(crcBuf), 0);
  return Buffer.concat([len, t, data, crc]);
}

function createPng(size) {
  const raw = Buffer.alloc((size * 4 + 1) * size);
  const blue = [0, 82, 147, 255]; // #005293
  const darkBlue = [0, 58, 108, 255];
  const gold = [254, 204, 2, 255]; // #FECC02

  // Nordic cross + subtle bottom badge gradient
  const crossX1 = Math.round(size * 0.28);
  const crossX2 = Math.round(size * 0.43);
  const crossY1 = Math.round(size * 0.41);
  const crossY2 = Math.round(size * 0.59);

  for (let y = 0; y < size; y++) {
    const rowStart = y * (size * 4 + 1);
    raw[rowStart] = 0; // filter none
    const t = y / size;
    for (let x = 0; x < size; x++) {
      const idx = rowStart + 1 + x * 4;
      const inCross =
        (x >= crossX1 && x <= crossX2) || (y >= crossY1 && y <= crossY2);

      if (inCross) {
        raw[idx] = gold[0];
        raw[idx + 1] = gold[1];
        raw[idx + 2] = gold[2];
        raw[idx + 3] = 255;
      } else {
        raw[idx] = Math.round(blue[0] * (1 - t * 0.35) + darkBlue[0] * (t * 0.35));
        raw[idx + 1] = Math.round(blue[1] * (1 - t * 0.35) + darkBlue[1] * (t * 0.35));
        raw[idx + 2] = Math.round(blue[2] * (1 - t * 0.35) + darkBlue[2] * (t * 0.35));
        raw[idx + 3] = 255;
      }
    }
  }

  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0);
  ihdr.writeUInt32BE(size, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // RGBA
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;

  const compressed = zlib.deflateSync(raw, { level: 9 });
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    makeChunk('IHDR', ihdr),
    makeChunk('IDAT', compressed),
    makeChunk('IEND', Buffer.alloc(0)),
  ]);
}

fs.mkdirSync('public', { recursive: true });
fs.writeFileSync('public/apple-touch-icon.png', createPng(180));
fs.writeFileSync('public/icon-192.png', createPng(192));
fs.writeFileSync('public/icon-512.png', createPng(512));

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
  <rect width="100" height="100" rx="22" fill="#005293"/>
  <rect x="28" y="0" width="15" height="100" fill="#FECC02"/>
  <rect x="0" y="42" width="100" height="16" fill="#FECC02"/>
</svg>`;
fs.writeFileSync('public/favicon.svg', svg, 'utf8');
console.log('Generated PWA icons in public/');
