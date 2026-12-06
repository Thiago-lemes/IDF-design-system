import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { contraste } from "../src/tokens/cor.mjs";

const ler = (rel) => readFileSync(new URL(rel, import.meta.url), "utf8");
const css = ler("../src/charts/graficos.css");
const semComentarios = css.replace(/\/\*[\s\S]*?\*\//g, "");
const tokens = ler("../src/tokens/tokens.css");
const series = ler("../src/tokens/series.css");
const motion = ler("../src/tokens/motion.css");
const primitivos = ler("../src/shell/primitivos.css");
const pacote = JSON.parse(ler("../package.json"));

const hexes = (texto) => Object.fromEntries([...texto.matchAll(/(--serie-\d(?:-sobre)?)\s*:\s*(#[0-9a-f]{6})/g)].map((m) => [m[1], m[2]]));
// Blocos: claro (primeiro :root), escuro por preferência do aparelho e escuro escolhido à mão.
const blocoClaro = semComentarios.split("@media")[0];
const blocoEscuro = semComentarios.split(':root[data-tema="escuro"]')[1];
const blocoMedia = semComentarios.split("@media (prefers-color-scheme: dark)")[1].split(':root[data-tema="escuro"]')[0];
const sobreClaro = hexes(blocoClaro);
const sobreEscuro = hexes(blocoEscuro);
const fundoSerie = (re, texto) => hexes(texto.match(re)[0]);
const serieClaro = hexes(series.split("@media")[0]);
const serieEscuro = hexes(series.split(':root[data-tema="escuro"]')[1]);

test("o pacote exporta graficos.css", () => {
  assert.equal(pacote.exports["./graficos.css"], "./src/charts/graficos.css");
});

test("os gráficos só usam papéis de token: nenhuma cor solta fora do texto sobre série", () => {
  const solto = [...semComentarios.matchAll(/#[0-9a-fA-F]{3,8}\b/g)].map((m) => m[0].toLowerCase());
  const permitidos = new Set([...Object.values(sobreClaro), ...Object.values(sobreEscuro)]);
  assert.deepEqual(solto.filter((h) => !permitidos.has(h)), [], "graficos.css tem cor solta");
});

test("toda variável lida existe em algum arquivo de tokens (ou é definida por quem usa)", () => {
  const definidas = new Set([...[tokens, series, motion, primitivos, semComentarios].flatMap((t) => [...t.matchAll(/(--[a-z0-9-]+)\s*:/g)].map((m) => m[1]))]);
  // Definidas pelo sistema (tema.css) ou inline pelo componente.
  const doUsuario = new Set(["--brand", "--brand-line", "--brand-text", "--c", "--d", "--sobre"]);
  const usadas = [...semComentarios.matchAll(/var\((--[a-z0-9-]+)/g)].map((m) => m[1]);
  const faltam = [...new Set(usadas)].filter((v) => !definidas.has(v) && !doUsuario.has(v));
  assert.deepEqual(faltam, []);
});

test("há texto sobre série para as seis, nos dois temas, e o escuro por preferência é igual ao escolhido", () => {
  for (const n of [1, 2, 3, 4, 5, 6]) {
    assert.ok(sobreClaro[`--serie-${n}-sobre`], `claro ${n}`);
    assert.ok(sobreEscuro[`--serie-${n}-sobre`], `escuro ${n}`);
  }
  assert.deepEqual(hexes(blocoMedia), sobreEscuro);
});

test("o texto sobre cada série tem pelo menos 4,3:1 (rótulo em negrito, quase AA)", () => {
  for (const n of [1, 2, 3, 4, 5, 6]) {
    const c = contraste(sobreClaro[`--serie-${n}-sobre`], serieClaro[`--serie-${n}`]);
    const e = contraste(sobreEscuro[`--serie-${n}-sobre`], serieEscuro[`--serie-${n}`]);
    assert.ok(c >= 4.3, `série ${n} claro: ${c.toFixed(2)}`);
    assert.ok(e >= 4.3, `série ${n} escuro: ${e.toFixed(2)}`);
  }
});

test("as durações de gráfico vão a zero em reduzir movimento", () => {
  const bloco = semComentarios.match(/@media \(prefers-reduced-motion: reduce\)\s*\{[^}]*\{([^}]*)\}/)[1];
  for (const t of ["--t-grafico: 0ms", "--t-grafico-linha: 0ms", "--graf-cascata: 0ms"]) assert.ok(bloco.includes(t), t);
});

test("as animações usam token de duração e só mexem em transform, opacity e no traço da linha", () => {
  const anims = [...semComentarios.matchAll(/@keyframes idf-[a-z-]+\s*\{([^}]*\{[^}]*\})\s*\}/g)].map((m) => m[1]);
  assert.ok(anims.length >= 5);
  for (const k of anims) assert.match(k, /transform:|opacity:|stroke-dashoffset:/);
  for (const m of semComentarios.matchAll(/animation:\s*idf-[a-z-]+\s+([^\s]+)/g)) assert.match(m[1], /^var\(--t-grafico/);
});

test("a grade e o desenho respeitam as marcas do padrão: hairline sólida, linha de 2px, barra até 24px", () => {
  assert.match(semComentarios, /--graf-linha:\s*2px/);
  assert.match(semComentarios, /--graf-barra-max:\s*24px/);
  assert.match(semComentarios, /--graf-vao:\s*2px/);
  assert.doesNotMatch(semComentarios, /stroke-dasharray:\s*[2-9]/, "grade tracejada é proibida");
  assert.match(semComentarios, /\.idf-grade\s*\{[^}]*stroke-width:\s*1;/);
});

test("itens de legenda e botões de alternar têm alvo de 44 px em tela de toque", () => {
  assert.match(semComentarios, /pointer:\s*coarse\)\s*\{\s*button\.idf-legenda__item\s*\{\s*min-height:\s*44px/);
  assert.match(semComentarios, /pointer:\s*coarse\)\s*\{\s*\.idf-alterna button\s*\{\s*min-height:\s*44px/);
});
