/**
 * Genera el código QR de la página del bazar y lo guarda como qr.png
 * Uso:  node scripts/generate-qr.js [url]
 */
const zlib = require("zlib");
const fs = require("fs");
const path = require("path");
const qrcode = require("./qrcode.min.js");

const url = process.argv[2] || "https://bazarmanongo.pages.dev";
const QUIET = 4; // módulos de margen
const TARGET = 600; // tamaño aproximado en píxeles

const qr = qrcode(0, "M"); // nivel de corrección de errores M
qr.addData(url);
qr.make();

const count = qr.getModuleCount();
const scale = Math.max(8, Math.floor(TARGET / (count + QUIET * 2)));
const size = (count + QUIET * 2) * scale;

// --- matriz de píxeles (0 = blanco, 1 = negro) ---
const pixels = Buffer.alloc(size * size, 0);
for (let y = 0; y < size; y++) {
  for (let x = 0; x < size; x++) {
    const row = Math.floor(y / scale) - QUIET;
    const col = Math.floor(x / scale) - QUIET;
    const dark =
      row >= 0 && row < count && col >= 0 && col < count && qr.isDark(row, col);
    if (dark) pixels[y * size + x] = 1;
  }
}

// --- codificación PNG (escala de grises 8 bits) ---
const CRC_TABLE = (() => {
  const t = new Int32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    t[n] = c;
  }
  return t;
})();

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

function chunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const body = Buffer.concat([Buffer.from(type, "ascii"), data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(body), 0);
  return Buffer.concat([len, body, crc]);
}

function toPng(width, height, gray) {
  const raw = Buffer.alloc((width + 1) * height);
  for (let y = 0; y < height; y++) {
    raw[y * (width + 1)] = 0; // filtro: ninguno
    for (let x = 0; x < width; x++) {
      raw[y * (width + 1) + 1 + x] = gray[y * width + x] ? 0 : 255;
    }
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; // bits por muestra
  ihdr[9] = 0; // escala de grises
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk("IHDR", ihdr),
    chunk("IDAT", zlib.deflateSync(raw, { level: 9 })),
    chunk("IEND", Buffer.alloc(0)),
  ]);
}

const out = path.join(__dirname, "..", "qr.png");
fs.writeFileSync(out, toPng(size, size, pixels));
console.log(`QR generado: ${out} (${size}x${size} px) -> ${url}`);
