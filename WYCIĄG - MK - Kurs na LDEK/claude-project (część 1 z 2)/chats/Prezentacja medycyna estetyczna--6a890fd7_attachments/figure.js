// Stylised front-view figure with numbered treatment zones -> PNG
const sharp = require("sharp");
const line = "#B9A9A6", fill = "#F7F2F0", zone = "#C6A15B", ink = "#2B1619";
const svg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 820" width="800" height="1640">
  <g fill="${fill}" stroke="${line}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">
    <!-- legs -->
    <path d="M142 440 C140 560 150 680 160 790 L196 790 C198 680 200 560 200 470 Z"/>
    <path d="M258 440 C260 560 250 680 240 790 L204 790 C202 680 200 560 200 470 Z"/>
    <!-- arms -->
    <path d="M118 200 C96 260 88 340 84 430 L104 432 C110 350 122 280 140 230 Z"/>
    <path d="M282 200 C304 260 312 340 316 430 L296 432 C290 350 278 280 260 230 Z"/>
    <!-- torso -->
    <path d="M120 196 C150 182 178 178 200 178 C222 178 250 182 280 196 C276 260 262 320 256 380 C262 410 264 430 262 452 L138 452 C136 430 138 410 144 380 C138 320 124 260 120 196 Z"/>
    <!-- neck -->
    <path d="M184 140 L184 182 L216 182 L216 140 Z"/>
    <!-- head -->
    <ellipse cx="200" cy="92" rx="47" ry="58"/>
    <!-- hands -->
    <ellipse cx="94" cy="456" rx="17" ry="28"/>
    <ellipse cx="306" cy="456" rx="17" ry="28"/>
  </g>
  <!-- zones -->
  <g fill="${zone}" fill-opacity="0.38" stroke="none">
    <path d="M155 70 C160 36 180 32 200 32 C220 32 240 36 245 70 C232 56 168 56 155 70 Z"/>           <!-- scalp -->
    <ellipse cx="200" cy="104" rx="36" ry="38"/>                                                      <!-- face -->
    <rect x="186" y="146" width="28" height="34" rx="6"/>                                            <!-- neck -->
    <path d="M150 198 C175 188 225 188 250 198 C246 228 226 244 200 246 C174 244 154 228 150 198 Z"/> <!-- decollete -->
    <ellipse cx="94" cy="456" rx="13" ry="22"/><ellipse cx="306" cy="456" rx="13" ry="22"/>          <!-- hands -->
    <path d="M160 330 C180 322 220 322 240 330 L246 410 C220 418 180 418 154 410 Z"/>                 <!-- abdomen -->
    <path d="M150 470 C165 478 185 478 196 474 L194 590 C180 594 166 594 154 590 Z"/>                 <!-- thigh L -->
    <path d="M250 470 C235 478 215 478 204 474 L206 590 C220 594 234 594 246 590 Z"/>                 <!-- thigh R -->
  </g>
  <!-- markers -->
  ${[[200, 48, 4], [200, 104, 1], [200, 164, 2], [200, 222, 3], [94, 456, 5], [200, 372, 6]].map(([x, y, n]) => `
  <circle cx="${x}" cy="${y}" r="15" fill="${ink}"/>
  <text x="${x}" y="${y + 6}" text-anchor="middle" font-family="DejaVu Serif, serif" font-size="17" fill="#FFFFFF">${n}</text>`).join("")}
  <circle cx="200" cy="532" r="15" fill="${ink}"/><text x="200" y="538" text-anchor="middle" font-family="DejaVu Serif, serif" font-size="17" fill="#FFFFFF">6</text>
</svg>`;
sharp(Buffer.from(svg)).png().toFile("figure.png").then(() => console.log("ok"));
