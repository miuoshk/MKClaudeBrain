// Schematic illustrations for the volumetry deck -> PNG (labels are added natively in PPTX via numbered markers)
const sharp = require("sharp");
const LINE = "#B9A9A6", FILL = "#F7F2F0", GOLD = "#C6A15B", INK = "#2B1619", WINE = "#8E1B2C", VEIN = "#6C6A9E", MUTED = "#7B6B6E";

const marker = (x, y, n, col = INK) => `<circle cx="${x}" cy="${y}" r="13" fill="${col}"/><text x="${x}" y="${y + 5}" text-anchor="middle" font-family="DejaVu Serif, serif" font-size="15" fill="#FFFFFF">${n}</text>`;
const svgWrap = (w, h, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w * 3}" height="${h * 3}">${body}</svg>`;
const render = (name, svg) => sharp(Buffer.from(svg)).png().toFile(name);

// ---------- faces ----------
const youngFace = "M150 30 C210 30 252 72 252 140 C252 192 244 228 224 266 C204 308 180 344 150 350 C120 344 96 308 76 266 C56 228 48 192 48 140 C48 72 90 30 150 30 Z";
const oldFace = "M150 34 C208 34 248 74 248 140 C248 184 246 214 244 248 C242 292 226 330 194 344 C176 352 162 356 150 356 C138 356 124 352 106 344 C74 330 58 292 56 248 C54 214 52 184 52 140 C52 74 92 34 150 34 Z";
const features = (aged) => `
  <g fill="none" stroke="${LINE}" stroke-width="2.5" stroke-linecap="round">
    <path d="M92 128 C104 120 120 120 132 126"/><path d="M168 126 C180 120 196 120 208 128"/>
    <path d="M98 150 C108 143 122 143 130 150 C122 156 108 156 98 150 Z"/><path d="M170 150 C178 143 192 143 202 150 C192 156 178 156 170 150 Z"/>
    <path d="M150 158 L146 206 C148 212 152 212 156 210"/>
    <path d="M124 248 C138 ${aged ? 252 : 256} 162 ${aged ? 252 : 256} 176 248"/>
    ${aged ? `<path d="M132 196 C120 214 114 230 116 246"/><path d="M168 196 C180 214 186 230 184 246"/>
    <path d="M118 256 C112 274 108 292 112 310"/><path d="M182 256 C188 274 192 292 188 310"/>
    <path d="M98 160 C104 168 116 172 128 170"/><path d="M202 160 C196 168 184 172 172 170"/>` : ""}
  </g>`;

const triangle = svgWrap(640, 380, `
  <g transform="translate(10,10)">
    <path d="${youngFace}" fill="${FILL}" stroke="${LINE}" stroke-width="3"/>${features(false)}
    <path d="M58 172 L242 172 L150 336 Z" fill="${GOLD}" fill-opacity="0.16" stroke="${GOLD}" stroke-width="3.5" stroke-linejoin="round"/>
  </g>
  <g fill="none" stroke="${GOLD}" stroke-width="3" stroke-linecap="round"><path d="M300 190 L336 190"/><path d="M326 180 L338 190 L326 200"/></g>
  <g transform="translate(330,10)">
    <path d="${oldFace}" fill="${FILL}" stroke="${LINE}" stroke-width="3"/>${features(true)}
    <path d="M72 318 L228 318 L150 150 Z" fill="${GOLD}" fill-opacity="0.16" stroke="${GOLD}" stroke-width="3.5" stroke-linejoin="round"/>
  </g>`);

const facemap = svgWrap(300, 380, `
  <path d="${youngFace}" fill="${FILL}" stroke="${LINE}" stroke-width="3"/>${features(false)}
  <g fill="${GOLD}" fill-opacity="0.34">
    <ellipse cx="62" cy="112" rx="14" ry="30"/><ellipse cx="238" cy="112" rx="14" ry="30"/>
    <ellipse cx="72" cy="182" rx="22" ry="12" transform="rotate(-12 72 182)"/><ellipse cx="228" cy="182" rx="22" ry="12" transform="rotate(12 228 182)"/>
    <ellipse cx="104" cy="200" rx="20" ry="16"/><ellipse cx="196" cy="200" rx="20" ry="16"/>
    <ellipse cx="150" cy="330" rx="26" ry="15"/>
    <ellipse cx="80" cy="282" rx="12" ry="22" transform="rotate(30 80 282)"/><ellipse cx="220" cy="282" rx="12" ry="22" transform="rotate(-30 220 282)"/>
  </g>
  ${marker(238, 112, 1)}${marker(228, 182, 2)}${marker(196, 200, 3)}${marker(150, 330, 4)}${marker(220, 282, 5)}`);

// half-face (patient's left) with mid-cheek safety lines and facial artery
const cheek = svgWrap(300, 380, `
  <path d="${youngFace}" fill="${FILL}" stroke="${LINE}" stroke-width="3"/>${features(false)}
  <path d="M150 168 L170 168 C196 166 236 160 250 150 L252 196 C240 196 214 198 196 204 C186 196 176 186 170 176 Z" fill="${GOLD}" fill-opacity="0.32"/>
  <path d="M164 176 C176 196 190 214 206 226" fill="none" stroke="${MUTED}" stroke-width="2.5" stroke-dasharray="6 5"/>
  <path d="M190 204 C214 198 236 196 252 196" fill="none" stroke="${MUTED}" stroke-width="2.5" stroke-dasharray="6 5"/>
  <path d="M220 300 C214 280 204 262 192 246 C182 232 172 222 166 212 C160 200 158 190 158 184" fill="none" stroke="${WINE}" stroke-width="3.5" stroke-linecap="round"/>
  <circle cx="176" cy="182" r="5.5" fill="${WINE}"/>
  ${marker(228, 176, 1, GOLD)}${marker(214, 228, 2, MUTED)}${marker(232, 296, 3, WINE)}${marker(184, 168, 4, WINE)}`);

// ---------- mandible ----------
const mandibleFront = svgWrap(320, 260, `
  <path d="M40 40 C40 120 62 180 104 214 C124 230 138 236 160 236 C182 236 196 230 216 214 C258 180 280 120 280 40 L250 40 C250 110 232 160 200 186 C186 196 174 200 160 200 C146 200 134 196 120 186 C88 160 70 110 70 40 Z" fill="${FILL}" stroke="${LINE}" stroke-width="3" stroke-linejoin="round"/>
  <g stroke="${MUTED}" stroke-width="1.5" stroke-dasharray="5 5"><path d="M103 20 L103 250"/><path d="M217 20 L217 250"/></g>
  <circle cx="103" cy="166" r="18" fill="${WINE}" fill-opacity="0.18"/><circle cx="217" cy="166" r="18" fill="${WINE}" fill-opacity="0.18"/>
  <circle cx="103" cy="166" r="5" fill="${WINE}"/><circle cx="217" cy="166" r="5" fill="${WINE}"/>
  <path d="M132 168 C140 160 180 160 188 168 L184 200 C170 206 150 206 136 200 Z" fill="${MUTED}" fill-opacity="0.15"/>
  <circle cx="160" cy="222" r="9" fill="${GOLD}"/>
  ${marker(160, 248, 1, GOLD)}${marker(240, 166, 2, WINE)}${marker(160, 150, 3, MUTED)}`);

function mandibleLat(r) {
  // r = gonial corner radius
  return `M58 120 L232 128 C236 104 240 78 248 56 C256 70 264 82 274 86 C284 78 294 62 306 58 C318 62 316 76 308 86 C302 130 300 ${226 - r} 298 ${226 - r * 0.2}
  C296 ${232 + r * 0.1} ${296 - r} 240 ${282 - r} 240 C262 240 248 236 234 232 C220 238 204 242 184 242 L96 244 C76 244 64 234 60 218 C56 196 54 160 58 120 Z`;
}
const jaw = svgWrap(380, 300, `
  <path d="${mandibleLat(22)}" fill="${FILL}" stroke="${LINE}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M244 96 L300 96 L296 228 C286 236 262 238 240 232 Z" fill="${WINE}" fill-opacity="0.10" stroke="${WINE}" stroke-opacity="0.35" stroke-width="1.5"/>
  <path d="M312 90 C334 110 340 170 326 220 L304 222 C306 170 308 120 312 90 Z" fill="${VEIN}" fill-opacity="0.16"/>
  <path d="M226 290 C228 270 232 252 234 236 C236 222 230 206 218 190 C204 172 186 160 168 150" fill="none" stroke="${WINE}" stroke-width="3.5" stroke-linecap="round"/>
  <circle cx="290" cy="226" r="8" fill="${GOLD}"/>
  ${marker(290, 262, 1, GOLD)}${marker(206, 262, 2, WINE)}${marker(270, 140, 3, INK)}${marker(346, 154, 4, VEIN)}`);
const jawTypes = svgWrap(660, 280, `
  <g transform="translate(0,0)"><path d="${mandibleLat(46)}" fill="${FILL}" stroke="${LINE}" stroke-width="3" stroke-linejoin="round"/></g>
  <g transform="translate(330,0)"><path d="${mandibleLat(6)}" fill="${FILL}" stroke="${LINE}" stroke-width="3" stroke-linejoin="round"/></g>`);

// ---------- temple side view ----------
const temple = svgWrap(420, 320, `
  <path d="M20 300 C30 180 70 70 170 36 C250 12 340 24 400 70 L400 300 Z" fill="${FILL}" stroke="none"/>
  <path d="M40 300 C48 200 82 100 170 58" fill="none" stroke="${LINE}" stroke-width="2"/>
  <path d="M330 36 C300 80 300 140 320 190" fill="none" stroke="${LINE}" stroke-width="2.5" stroke-dasharray="2 6" stroke-linecap="round"/>
  <path d="M96 150 C80 170 74 200 82 228 C88 244 100 252 112 254" fill="none" stroke="${LINE}" stroke-width="7" stroke-linecap="round"/>
  <path d="M100 140 C120 100 170 74 240 64" fill="none" stroke="${MUTED}" stroke-width="2.5" stroke-dasharray="7 5"/>
  <path d="M112 254 C160 252 250 250 330 248" fill="none" stroke="${LINE}" stroke-width="12" stroke-linecap="round"/>
  <path d="M352 210 C376 200 398 222 396 254 C394 290 372 300 356 290 C346 282 346 262 352 250 C344 242 342 222 352 210 Z" fill="${FILL}" stroke="${LINE}" stroke-width="3"/>
  <path d="M220 236 C214 214 222 196 236 180" fill="none" stroke="${GOLD}" stroke-width="2" stroke-dasharray="3 4"/>
  <path d="M206 272 C214 250 214 238 222 222 C228 210 224 196 232 182" fill="none" stroke="${MUTED}" stroke-width="2.5" stroke-dasharray="1 5" stroke-linecap="round"/>
  <path d="M332 290 C330 250 326 210 312 170 C298 132 266 104 220 92 C190 86 160 92 140 102" fill="none" stroke="${WINE}" stroke-width="3" stroke-linecap="round"/>
  <ellipse cx="200" cy="170" rx="70" ry="54" fill="${GOLD}" fill-opacity="0.18"/>
  <circle cx="132" cy="122" r="7" fill="${GOLD}"/>
  <circle cx="290" cy="247" r="7" fill="${INK}"/>
  ${marker(150, 104, 1, GOLD)}${marker(290, 222, 2, INK)}${marker(228, 270, 3, MUTED)}${marker(316, 196, 4, WINE)}${marker(206, 52, 5, MUTED)}${marker(74, 192, 6, MUTED)}`);

(async () => {
  await Promise.all([
    render("triangle.png", triangle), render("facemap.png", facemap), render("cheek.png", cheek),
    render("chin.png", mandibleFront), render("jaw.png", jaw), render("jawtypes.png", jawTypes), render("temple.png", temple),
  ]);
  console.log("ok");
})();
