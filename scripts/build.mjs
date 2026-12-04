// Draws the terminal card in assets/dark_mode.svg and assets/light_mode.svg.
// Edit the lines below, then run: node scripts/build.mjs
import { writeFileSync } from "node:fs";
import assert from "node:assert/strict";

const ROOT = new URL("..", import.meta.url);

const ASCII = [
  " █████╗ ██╗  ██╗██████╗ ",
  "██╔══██╗██║  ██║██╔══██╗",
  "███████║███████║██████╔╝",
  "██╔══██║██╔══██║██╔══██╗",
  "██║  ██║██║  ██║██║  ██║",
  "╚═╝  ╚═╝╚═╝  ╚═╝╚═╝  ╚═╝",
  "",
  "  Affan",
  "  Hossain Rakib",
  "",
  "  Software Engineer",
  "  Dhaka, Bangladesh",
];

const THEMES = {
  dark: { bg: "#0D1117", border: "#30363D", key: "#58A6FF", value: "#C9D1D9", dim: "#6E7681", accent: "#3FB950" },
  light: { bg: "#FFFFFF", border: "#D0D7DE", key: "#0969DA", value: "#24292F", dim: "#8C959F", accent: "#1A7F37" },
};

const TITLE = "affan@itsaffan.com";
const WIDTH = 60; // characters in the right column
const CHAR_W = 9.6; // Consolas at 16px with the 109% size-adjust below

function cardLines() {
  return [
    ["Role", "Software Engineer · Open to SWE / ML roles"],
    ["Previously", "Frontend Engineer Intern @ Foodeva"],
    ["Education", "BSc CSE, BRAC University (CGPA 3.79)"],
    ["Location", "Dhaka, Bangladesh"],
    [],
    ["Languages.Programming", "TypeScript, JavaScript, Python"],
    ["Languages.Query", "SQL, Prisma, Mongoose"],
    ["Languages.Real", "English, Bangla"],
    [],
    ["Frontend", "React, Next.js, TanStack Query, Tailwind"],
    ["Backend", "Node.js, Express, Prisma, Redis, Zod, Stripe"],
    ["Databases", "PostgreSQL, MongoDB, MySQL"],
    ["Mobile", "React Native (Expo), NativeWind"],
    ["ML", "Python, NumPy, pandas, scikit-learn"],
    [],
    ["Hobbies", "Walking, Listening to podcasts"],
    null,
    ["section", "Contact"],
    ["Email", "affanhossainrakib@gmail.com"],
    ["Portfolio", "itsaffan.com"],
    ["LinkedIn", "affanhossainrakib"],
  ];
}

const xml = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
// "Title -————————-—-" in the style of Andrew6rant's card
const rule = (label) => ` -${"—".repeat(WIDTH - label.length - 5)}-—-`;

function renderSvg(theme) {
  const t = THEMES[theme];
  const LH = 20, TOP = 35, LEFT_X = 25, X = 300;
  const lines = [["title", TITLE], ...cardLines()];
  const width = Math.ceil(X + WIDTH * CHAR_W + 25);
  const height = TOP + (lines.length - 1) * LH + 25;

  const keys = (k) => k.split(".").map((p) => `<tspan class="k">${xml(p)}</tspan>`).join(".");
  const body = lines.map((line, i) => {
    const y = TOP + i * LH;
    if (line === null) return "";
    const [k, v] = line;
    if (k === undefined) return `<tspan x="${X}" y="${y}" class="d">. </tspan>`;
    if (k === "title") return `<tspan x="${X}" y="${y}" class="k">${xml(v)}</tspan><tspan class="d">${rule(v)}</tspan>`;
    if (k === "section") return `<tspan x="${X}" y="${y}">- ${xml(v)}</tspan><tspan class="d">${rule("- " + v)}</tspan>`;
    assert.ok(k.length + v.length <= WIDTH - 6, `line too long: ${k}`);
    const dots = ".".repeat(Math.max(1, WIDTH - k.length - v.length - 5));
    return `<tspan x="${X}" y="${y}" class="d">. </tspan>${keys(k)}:<tspan class="d"> ${dots} </tspan><tspan class="v">${xml(v)}</tspan>`;
  });

  // block-letter rows (with box-drawing chars) sit tighter so the glyphs touch; the block is centred vertically
  const steps = ASCII.map((l, i) => (i === 0 ? 0 : /[█╗╝║═]/.test(l) ? 17 : LH));
  let ay = TOP + Math.round(((lines.length - 1) * LH - steps.reduce((a, b) => a + b)) / 2);
  const left = ASCII.map((l, i) => `<tspan x="${LEFT_X}" y="${(ay += steps[i])}">${xml(l)}</tspan>`);

  return `<svg xmlns="http://www.w3.org/2000/svg" font-family="ConsolasFallback,Consolas,Menlo,'DejaVu Sans Mono',monospace" width="${width}" height="${height}" font-size="16px">
<style>
@font-face { src: local('Consolas'), local('Consolas Bold'); font-family: 'ConsolasFallback'; font-display: swap; -webkit-size-adjust: 109%; size-adjust: 109%; }
.k { fill: ${t.key}; } .v { fill: ${t.value}; } .d { fill: ${t.dim}; }
text, tspan { white-space: pre; }
</style>
<rect width="${width}" height="${height}" fill="${t.bg}" stroke="${t.border}" rx="15"/>
<text xml:space="preserve" fill="${t.accent}">${left.join("\n")}</text>
<text xml:space="preserve" fill="${t.value}">${body.join("\n")}</text>
</svg>
`;
}

const svgs = { dark: renderSvg("dark"), light: renderSvg("light") };
for (const svg of Object.values(svgs)) {
  assert.ok(svg.startsWith("<svg"));
  assert.ok(!svg.includes("undefined") && !svg.includes("NaN"));
}
writeFileSync(new URL("assets/dark_mode.svg", ROOT), svgs.dark);
writeFileSync(new URL("assets/light_mode.svg", ROOT), svgs.light);
console.log("cards rebuilt");
