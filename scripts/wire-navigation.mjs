import { readFileSync, writeFileSync, mkdirSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");
const srcDir = join(root, "stitch-export");
const publicDir = join(root, "public");
const files = [
  "index.html",
  "games.html",
  "tournaments.html",
  "menu.html",
  "about.html",
];

const titles = {
  "index.html": "Checkmate Board Game Cafe | Where Every Move is a Memory",
  "games.html": "Board Game Library | Checkmate Board Game Cafe",
  "tournaments.html": "Tournaments & Events | Checkmate Board Game Cafe",
  "menu.html": "Cafe Menu | Checkmate Board Game Cafe",
  "about.html": "About Us | Checkmate Board Game Cafe",
};

function wireNav(html) {
  let out = html;
  const links = [
    ["Games", "games.html"],
    ["Library", "games.html"],
    ["Tournaments", "tournaments.html"],
    ["Menu", "menu.html"],
    ["About", "about.html"],
    ["About Us", "about.html"],
  ];
  for (const [label, target] of links) {
    const re = new RegExp(
      `<a([^>]*?)href="#"([^>]*)>\\s*${label}\\s*<\\/a>`,
      "gi"
    );
    out = out.replace(re, `<a$1href="${target}"$2>${label}</a>`);
  }
  out = out.replace(/href="#"\s*>\s*Browse All Games/gi, 'href="games.html">Browse All Games');
  out = out.replace(
    /(<img[^>]*alt="Checkmate Logo"[^>]*>)/i,
    '<a href="index.html" class="inline-flex items-center gap-3">$1</a>'
  );
  return out;
}

mkdirSync(publicDir, { recursive: true });
for (const file of files) {
  const src = readFileSync(join(srcDir, file), "utf8");
  let wired = wireNav(src);
  if (!/<title>/i.test(wired) && titles[file]) {
    wired = wired.replace(/<head>/i, `<head>\n<title>${titles[file]}</title>`);
  }
  writeFileSync(join(publicDir, file), wired, "utf8");
  console.log("Wired", file);
}