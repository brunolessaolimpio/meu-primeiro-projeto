// Testes automáticos do Scanner de Documentos.
//
// Como a aplicação é um único arquivo (index.html), os testes leem esse
// arquivo e conferem:
//   1. a estrutura básica da página;
//   2. que o JavaScript está sintaticamente válido;
//   3. que todo elemento buscado pelo JavaScript existe no HTML
//      (isso pega o erro clássico de renomear um id e esquecer o outro lado);
//   4. que as funcionalidades principais continuam presentes;
//   5. que o limite de compressão continua sendo 1 MB.
//
// Eles rodam com o test runner nativo do Node, sem nenhuma dependência:
//   node --test
//
// No GitHub, o workflow em .github/workflows/testes.yml roda estes mesmos
// testes a cada push e pull request.

import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");

/**
 * Extrai o conteúdo das tags <script> de JavaScript sem src (código da
 * página). Blocos de dados, como o JSON-LD de SEO
 * (<script type="application/ld+json">), não são JavaScript e ficam fora.
 */
function extractInlineScripts(source) {
  const scripts = [];
  const pattern = /<script([^>]*)>([\s\S]*?)<\/script>/gi;
  for (const match of source.matchAll(pattern)) {
    const attributes = match[1];
    if (/\bsrc=/.test(attributes)) continue;
    const type = attributes.match(/\btype="([^"]+)"/i)?.[1]?.toLowerCase();
    const isJavaScript =
      type === undefined ||
      type === "text/javascript" ||
      type === "application/javascript" ||
      type === "module";
    if (isJavaScript) scripts.push(match[2]);
  }
  return scripts;
}

test("a página tem a estrutura básica esperada", () => {
  assert.match(html, /^<!doctype html>/i);
  assert.match(html, /<html lang="pt-BR">/);
  assert.match(html, /<title>Scanner de Documentos<\/title>/);
  assert.match(html, /<meta name="viewport"/);
});

test("o JavaScript da página está sintaticamente válido", () => {
  const scripts = extractInlineScripts(html);
  assert.ok(scripts.length > 0, "nenhum script inline encontrado");
  for (const code of scripts) {
    // new Function apenas compila o código (não executa): se houver erro
    // de sintaxe, ele lança SyntaxError e o teste falha.
    assert.doesNotThrow(() => new Function(code));
  }
});

test("todo elemento buscado pelo JavaScript existe no HTML", () => {
  const idsInHtml = new Set(
    [...html.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]),
  );
  const idsUsedInJs = new Set(
    [...html.matchAll(/elementById\("([^"]+)"\)/g)].map((match) => match[1]),
  );
  assert.ok(idsUsedInJs.size > 0, "nenhum elementById encontrado");
  for (const id of idsUsedInJs) {
    assert.ok(idsInHtml.has(id), `id "${id}" usado no JS não existe no HTML`);
  }
});

test("as funcionalidades principais continuam presentes", () => {
  const expectedFunctions = [
    "startCamera", // captura pela câmera
    "detectQuadInCanvas", // detecção automática de bordas
    "warpCanvasByQuad", // correção de perspectiva
    "buildPdfBlob", // geração do PDF
    "buildPdfWithinSizeLimit", // compressão até o limite de tamanho
    "generatePdfRecord", // gerar e salvar no histórico
    "shareGeneratedPdf", // compartilhar (inclui WhatsApp)
    "renderGeneratedPdfHistory", // histórico de PDFs gerados
  ];
  for (const name of expectedFunctions) {
    assert.match(
      html,
      new RegExp(`function ${name}\\b`),
      `função ${name} não encontrada`,
    );
  }
});

test("a interface oferece compressão, nome do PDF e WhatsApp", () => {
  assert.match(html, /value="comprimido"/);
  assert.match(html, /id="pdfName"/);
  assert.match(html, /id="btnWhatsApp"/);
  assert.match(html, /id="historyList"/);
});

test("o limite de compressão é de 1 MB (1.000.000 de bytes)", () => {
  assert.match(html, /pdfMaxCompressedSizeBytes:\s*1_?000_?000\b/);
});

test("a página não carrega scripts externos", () => {
  // Privacidade e simplicidade: nenhum <script src="..."> de terceiros.
  assert.doesNotMatch(html, /<script[^>]*\bsrc=/i);
});
