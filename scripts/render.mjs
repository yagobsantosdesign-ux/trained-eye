#!/usr/bin/env node
// Renderiza um HTML no tamanho real com o Chrome instalado, sem dependências.
// Usa o protocolo de depuração do Chrome (CDP) para travar o viewport exato:
// o --window-size do modo headless novo tem largura mínima de 500 px e erra o iPhone.
// Uso: node render.mjs <entrada.html[?query]> <saida.png> [largura=393] [altura=852] [escala=3]
import { spawn } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const [entrada, saida, w = "393", h = "852", escala = "3"] = process.argv.slice(2);
if (!entrada || !saida) {
  console.error("Uso: node render.mjs <entrada.html> <saida.png> [largura] [altura] [escala]");
  process.exit(1);
}

const chrome = [
  process.env.CHROME_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
  "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
  "/usr/bin/chromium",
].filter(Boolean).find((c) => existsSync(c));
if (!chrome) {
  console.error("Chrome ou Edge não encontrado. Defina CHROME_PATH com o caminho do navegador.");
  process.exit(1);
}

// aceita "arquivo.html?param=..." (a query fica fora da conversão do caminho)
const [caminho, query] = entrada.split("?");
const alvo = entrada.startsWith("http")
  ? entrada
  : pathToFileURL(resolve(caminho)).href + (query ? `?${query}` : "");

const perfil = mkdtempSync(join(tmpdir(), "render-"));
const proc = spawn(chrome, [
  "--headless=new",
  "--disable-gpu",
  "--hide-scrollbars",
  "--allow-file-access-from-files",
  "--no-first-run",
  "--remote-debugging-port=0",
  `--user-data-dir=${perfil}`,
  "about:blank",
], { stdio: "ignore" });

const espera = (ms) => new Promise((r) => setTimeout(r, ms));
let fim = 0;
const sair = (code, msg) => {
  if (msg) (code ? console.error : console.log)(msg);
  try { proc.kill(); } catch {}
  setTimeout(() => { try { rmSync(perfil, { recursive: true, force: true }); } catch {} process.exit(code); }, 300);
};
setTimeout(() => sair(1, "Tempo esgotado."), 30000);

try {
  // porta escrita pelo Chrome no perfil
  let porta;
  for (let i = 0; i < 100 && !porta; i++) {
    const f = join(perfil, "DevToolsActivePort");
    if (existsSync(f)) porta = readFileSync(f, "utf8").split("\n")[0].trim();
    else await espera(100);
  }
  if (!porta) throw new Error("O Chrome não abriu a porta de depuração.");

  const lista = await (await fetch(`http://127.0.0.1:${porta}/json/list`)).json();
  const pagina = lista.find((t) => t.type === "page");
  const ws = new WebSocket(pagina.webSocketDebuggerUrl);
  await new Promise((ok, erro) => { ws.onopen = ok; ws.onerror = erro; });

  let id = 0;
  const pendentes = new Map();
  const eventos = [];
  ws.onmessage = (m) => {
    const d = JSON.parse(m.data);
    if (d.id && pendentes.has(d.id)) { pendentes.get(d.id)(d); pendentes.delete(d.id); }
    else if (d.method) eventos.push(d.method);
  };
  const cdp = (method, params = {}) => new Promise((ok) => {
    const n = ++id; pendentes.set(n, ok); ws.send(JSON.stringify({ id: n, method, params }));
  });

  await cdp("Page.enable");
  await cdp("Emulation.setDeviceMetricsOverride", {
    width: Number(w), height: Number(h), deviceScaleFactor: Number(escala), mobile: Number(w) < 768,
  });
  await cdp("Page.navigate", { url: alvo });
  for (let i = 0; i < 100 && !eventos.includes("Page.loadEventFired"); i++) await espera(100);
  // sem <meta viewport>, o modo celular monta a página em 980 px; injeta uma se faltar
  await cdp("Runtime.evaluate", { expression: `(()=>{if(!document.querySelector('meta[name=viewport]')){const m=document.createElement('meta');m.name='viewport';m.content='width=device-width, initial-scale=1';document.head.appendChild(m);}})()` });
  await espera(300);
  // fontes da web e animações de entrada
  await cdp("Runtime.evaluate", { expression: "document.fonts.ready.then(()=>true)", awaitPromise: true });
  await espera(1500);

  const shot = await cdp("Page.captureScreenshot", { format: "png" });
  if (!shot.result?.data) throw new Error(JSON.stringify(shot.error || shot));
  writeFileSync(resolve(saida), Buffer.from(shot.result.data, "base64"));
  ws.close();
  fim = 1;
  sair(0, `ok ${resolve(saida)} (${w}x${h} @${escala}x)`);
} catch (e) {
  if (!fim) sair(1, `Falhou: ${e.message}`);
}
