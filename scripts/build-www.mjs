// Copia o app web para www/, a pasta que o Capacitor empacota no APK.
// Troca o Google Fonts por fontes locais, para o app funcionar 100% offline.
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";

const FONTES = [
  { familia: "Figtree", pacote: "figtree", pesos: [400, 500, 600, 700] },
  { familia: "Bricolage Grotesque", pacote: "bricolage-grotesque", pesos: [600, 800] },
];

rmSync("www", { recursive: true, force: true });
mkdirSync("www/fonts", { recursive: true });
for (const f of ["manifest.webmanifest", "icon.svg"]) cpSync(f, `www/${f}`);

let css = "";
for (const { familia, pacote, pesos } of FONTES) {
  for (const peso of pesos) {
    const arquivo = `${pacote}-latin-${peso}-normal.woff2`;
    cpSync(`node_modules/@fontsource/${pacote}/files/${arquivo}`, `www/fonts/${arquivo}`);
    css += `@font-face{font-family:"${familia}";font-style:normal;font-weight:${peso};font-display:swap;src:url(${arquivo}) format("woff2")}\n`;
  }
}
writeFileSync("www/fonts/fonts.css", css);

let html = readFileSync("index.html", "utf8");
const antes = html.length;
html = html
  .replace(/<link rel="preconnect" href="https:\/\/fonts\.googleapis\.com">\n?/, "")
  .replace(/<link rel="stylesheet" href="https:\/\/fonts\.googleapis\.com[^"]*">/, '<link rel="stylesheet" href="fonts/fonts.css">');
if (html.length === antes || html.includes("fonts.googleapis.com")) throw new Error("Não encontrei o link do Google Fonts em index.html");
writeFileSync("www/index.html", html);
console.log("www/ pronto (fontes locais)");
