// Copia o app web para www/, a pasta que o Capacitor empacota no APK.
import { cpSync, mkdirSync, rmSync } from "node:fs";
rmSync("www", { recursive: true, force: true });
mkdirSync("www");
for (const f of ["index.html", "manifest.webmanifest", "icon.svg"]) cpSync(f, `www/${f}`);
console.log("www/ pronto");
