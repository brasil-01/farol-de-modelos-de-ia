#!/usr/bin/env node
/**
 * Descoberta de candidatos para o catálogo — estratégia inspirada em
 * hft.md/uncensored-ai, que monta a lista dele a partir do UGI Leaderboard:
 *
 *  1. UGI Leaderboard (CSV público no Hugging Face)  → recortes "menos recusas"
 *  2. HuggingFace em alta com tag `gguf`             → modelos que rodam local
 *  3. Ollama library                                 → confirmação de comando pronto
 *
 * O script deduplica contra src/lib/models.ts e grava o relatório em
 * scripts/candidatos.json. A curadoria editorial (fichas em pt-BR) continua
 * sendo humana: nada aqui entra no catálogo sozinho.
 *
 * Uso: npm run descobrir   (ou: node scripts/descobrir.mjs)
 */
import { readFile, writeFile } from "node:fs/promises";

const FONTES = {
  ugi: "https://huggingface.co/spaces/DontPlanToEnd/UGI-Leaderboard/resolve/main/ugi-leaderboard-data.csv",
  hfTrending:
    "https://huggingface.co/api/models?filter=gguf&sort=trendingScore&direction=-1&limit=40",
  ollama: "https://ollama.com/library",
};

const UA = "farol-de-modelos-descoberta/1.0 (+https://github.com/farol)";

async function texto(url) {
  const r = await fetch(url, {
    headers: { "user-agent": UA, accept: "*/*" },
    redirect: "follow",
  });
  if (!r.ok) throw new Error(`${url} → HTTP ${r.status}`);
  return await r.text();
}

/** Parser CSV mínimo (aspas, vírgulas e quebras de linha dentro de campos). */
function parseCsv(t) {
  if (t.charCodeAt(0) === 0xfeff) t = t.slice(1); // BOM
  const linhas = [];
  let linha = [];
  let campo = "";
  let aspas = false;
  for (let i = 0; i < t.length; i++) {
    const c = t[i];
    if (aspas) {
      if (c === '"') {
        if (t[i + 1] === '"') {
          campo += '"';
          i++;
        } else aspas = false;
      } else campo += c;
    } else if (c === '"') aspas = true;
    else if (c === ",") {
      linha.push(campo);
      campo = "";
    } else if (c === "\n") {
      linha.push(campo);
      linhas.push(linha);
      linha = [];
      campo = "";
    } else if (c !== "\r") campo += c;
  }
  if (campo.length || linha.length) {
    linha.push(campo);
    linhas.push(linha);
  }
  const [cabecalho, ...dados] = linhas;
  return dados
    .filter((r) => r.length === cabecalho.length)
    .map((r) => Object.fromEntries(cabecalho.map((h, i) => [h, r[i]])));
}

/** Padrões de nomes de variantes "menos recusas" (mesmo recorte do hft.md). */
const RECUSA =
  /uncensored|abliterated|heretic|heresy|derestricted|decensored|noslop|lorablated|tainted|rpmax|no[-_ ]?refusal/i;

function num(v) {
  const n = Number.parseFloat(String(v ?? "").replace(",", "."));
  return Number.isFinite(n) ? n : 0;
}

async function fonteUgi() {
  const csv = await texto(FONTES.ugi);
  const linhas = parseCsv(csv);
  const candidatos = linhas
    .filter((l) => RECUSA.test(l["author/model_name"] ?? ""))
    .map((l) => ({
      modelo: l["author/model_name"],
      link: l["Model Link"],
      parametrosAtivos: num(l["Active Parameters"]),
      ugi: num(l["UGI 🏆"]),
      raciocinio: num(l["NatInt 💡"]),
      respostas10: num(l["W/10 👍"]),
      pensador: l["Is Thinking Model"] === "TRUE",
      lancamento: l["Release Date"],
    }))
    // Critério do hft.md: pelo menos 7 respostas em 10; ordena por UGI + raciocínio
    .filter((c) => c.respostas10 >= 7)
    .sort(
      (a, b) => b.ugi + b.raciocinio - (a.ugi + a.raciocinio) || b.ugi - a.ugi,
    );
  return { totalLinhas: linhas.length, candidatos: candidatos.slice(0, 15) };
}

async function fonteHfTrending() {
  const bruto = await texto(FONTES.hfTrending);
  const modelos = JSON.parse(bruto);
  return modelos.map((m) => ({
    id: m.id,
    downloads: m.downloads ?? 0,
    likes: m.likes ?? 0,
    autor: m.id.split("/")[0],
    nome: m.id.split("/")[1],
  }));
}

async function fonteOllama() {
  const html = await texto(FONTES.ollama);
  const tags = [
    ...html.matchAll(/href="\/library\/([a-z0-9][a-z0-9._:-]*)"/g),
  ].map((m) => m[1]);
  return [...new Set(tags)].sort();
}

/** Sugere a tag do Ollama mais próxima de um id do Hugging Face. */
function sugerirOllama(id, tags) {
  const parte = id.split("/")[1]?.toLowerCase() ?? "";
  const candidatas = tags.filter(
    (t) => parte.includes(t) || t.includes(parte.split("-")[0]),
  );
  candidatas.sort((a, b) => b.length - a.length);
  return candidatas[0] ?? null;
}

async function jaCatalogado() {
  const ts = await readFile(
    new URL("../src/lib/models.ts", import.meta.url),
    "utf8",
  );
  const slugs = [...ts.matchAll(/slug: "([^"]+)"/g)].map((m) => m[1]);
  const comandos = [...ts.matchAll(/comando: "ollama run ([^"]+)"/g)].map(
    (m) => m[1],
  );
  const fontes = [...ts.matchAll(/fonte: "?(https?:\/\/[^"\s]+)/g)].map(
    (m) => m[1],
  );
  return { slugs, comandos, fontes };
}

async function main() {
  const [ugi, hf, ollama, catalogo] = await Promise.all([
    fonteUgi(),
    fonteHfTrending(),
    fonteOllama(),
    jaCatalogado(),
  ]);

  const hfComOllama = hf.map((m) => ({
    ...m,
    ollama: sugerirOllama(m.id, ollama),
    jaCatalogado: catalogo.fontes.some((f) => f.includes(m.id)),
  }));

  const relatorio = {
    geradoEm: new Date().toISOString().slice(0, 10),
    fontes: FONTES,
    contagens: {
      ugiLinhas: ugi.totalLinhas,
      ugiMenosRecusas: ugi.candidatos.length,
      hfTrendingGguf: hfComOllama.length,
      hfJaCatalogados: hfComOllama.filter((m) => m.jaCatalogado).length,
      ollamaTags: ollama.length,
      catalogoAtual: catalogo.slugs.length,
    },
    criterios: {
      menosRecusas:
        "nome indica variante sem recusa + W/10 ≥ 7 (critério do hft.md) + ranking UGI+NatInt",
      trending: "tag gguf no Hugging Face, ordenado por trendingScore",
      dedupe: "contra slugs, comandos e fontes de src/lib/models.ts",
    },
    menosRecusas: ugi.candidatos,
    trendingGguf: hfComOllama,
    ollamaTags: ollama,
    jaCatalogado: catalogo,
  };

  await writeFile(
    new URL("./candidatos.json", import.meta.url),
    JSON.stringify(relatorio, null, 2) + "\n",
  );

  console.log("== Farol · descoberta ==");
  console.log(
    `UGI: ${ugi.totalLinhas} linhas → ${ugi.candidatos.length} candidatos "menos recusas" (W/10 ≥ 7)`,
  );
  console.log(
    `HF trending+gguf: ${hfComOllama.length} (${relatorio.contagens.hfJaCatalogados} já no catálogo)`,
  );
  console.log(`Ollama library: ${ollama.length} tags`);
  console.log(`Catálogo atual: ${catalogo.slugs.length} fichas`);
  console.log("→ scripts/candidatos.json");
}

main().catch((erro) => {
  console.error("Falha na descoberta:", erro.message);
  process.exit(1);
});
