import { describe, expect, it } from "vitest";
import {
  ATUALIZADO_EM,
  categorias,
  formatarData,
  modelos,
  modelosDaCategoria,
  modelosRelacionados,
  nomeCategoria,
  obterModelo,
  type CategoriaId,
} from "./models";
import { CAPACIDADES, capacidadesDo } from "./capacidades";

describe("catálogo de modelos", () => {
  it("tem slugs únicos e amigáveis para URL", () => {
    const slugs = modelos.map((m) => m.slug);
    expect(new Set(slugs).size).toBe(modelos.length);
    for (const slug of slugs) {
      expect(slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
    }
  });

  it("tem todos os campos essenciais preenchidos", () => {
    for (const m of modelos) {
      expect(m.nome.length, m.slug).toBeGreaterThan(0);
      expect(m.autor.length, m.slug).toBeGreaterThan(0);
      expect(m.lancamento.length, m.slug).toBeGreaterThan(0);
      expect(m.resumo.length, m.slug).toBeGreaterThan(20);
      expect(m.destaques.length, m.slug).toBeGreaterThanOrEqual(3);
      expect(m.notasExecucao.length, m.slug).toBeGreaterThanOrEqual(1);
      expect(m.fonte, m.slug).toMatch(/^https:\/\//);
      expect(m.comando, m.slug).toMatch(/^ollama run \S/);
      expect(m.memoriaEstimadaGb, m.slug).toBeGreaterThan(0);
      expect(m.quantizacao.length, m.slug).toBeGreaterThan(0);
      expect(m.contexto.length, m.slug).toBeGreaterThan(0);
      expect(m.revisadoEm, m.slug).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    }
  });

  it("só usa categorias conhecidas e pelo menos uma por modelo", () => {
    const idsValidos = new Set(categorias.map((c) => c.id));
    for (const m of modelos) {
      expect(m.categorias.length, m.slug).toBeGreaterThanOrEqual(1);
      for (const c of m.categorias) {
        expect(idsValidos.has(c), `${m.slug}: ${c}`).toBe(true);
      }
    }
  });

  it("cada categoria tem pelo menos um modelo", () => {
    for (const c of categorias) {
      expect(modelosDaCategoria(c.id).length).toBeGreaterThanOrEqual(1);
    }
  });

  it("a categoria 'menos recusas' deixa claro que é relato dos autores", () => {
    const desc = categorias.find((c) => c.id === "menos-recusas");
    expect(desc).toBeDefined();
    expect(desc?.resumo).toMatch(/autores/);
    expect(desc?.resumo).toMatch(
      /não avaliação independente|relato dos autores/,
    );
  });

  it("obterModelo encontra por slug e devolve undefined quando não existe", () => {
    const primeiro = modelos[0];
    expect(obterModelo(primeiro.slug)).toBe(primeiro);
    expect(obterModelo("nao-existe-nada")).toBeUndefined();
  });

  it("modelosRelacionados não inclui o próprio modelo e respeita o limite", () => {
    const modelo = modelos[0];
    const relacionados = modelosRelacionados(modelo, 3);
    expect(relacionados).toHaveLength(3);
    expect(relacionados.some((m) => m.slug === modelo.slug)).toBe(false);
  });

  it("nomeCategoria devolve o nome bonito de cada categoria", () => {
    for (const c of categorias) {
      expect(nomeCategoria(c.id)).toBe(c.nome);
    }
  });

  it("formatarData devolve datas em português", () => {
    expect(formatarData("2025-12-01")).toMatch(/dezembro/i);
    expect(formatarData("2025-12-01")).toMatch(/2025/);
    expect(formatarData("data-malformada")).toBe("data-malformada");
  });

  it("a data de atualização do retrato é uma data ISO válida", () => {
    expect(ATUALIZADO_EM).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });

  it("a categoria de contexto longo só inclui modelos com janela grande", () => {
    const compactosComContextoLongo: string[] = [];
    for (const m of modelosDaCategoria("contexto-longo" as CategoriaId)) {
      // 16 mil tokens é claramente insuficiente para a categoria
      if (/16 mil/.test(m.contexto)) compactosComContextoLongo.push(m.slug);
    }
    expect(compactosComContextoLongo).toEqual([]);
  });
});

describe("capacidades (tags coloridas)", () => {
  it("todo modelo tem ao menos Texto e só usa ids conhecidos", () => {
    for (const m of modelos) {
      const caps = capacidadesDo(m);
      expect(caps.length, m.slug).toBeGreaterThanOrEqual(1);
      expect(caps, m.slug).toContain("texto");
      for (const c of caps) {
        expect(CAPACIDADES[c], `${m.slug}: ${c}`).toBeDefined();
        expect(CAPACIDADES[c].fundo).toMatch(/^#/);
        expect(CAPACIDADES[c].corTexto).toMatch(/^#/);
      }
    }
  });

  it("reflete sinais conhecidos de visão, áudio, código e agente", () => {
    const obter = (slug: string) => {
      const m = obterModelo(slug);
      if (!m) throw new Error(`ficha ausente: ${slug}`);
      return m;
    };

    const visao = capacidadesDo(obter("qwen2-5-vl-7b"));
    expect(visao).toEqual(expect.arrayContaining(["visao", "video", "codigo"]));

    expect(capacidadesDo(obter("gemma3n-e4b"))).toContain("audio");

    const agente = capacidadesDo(obter("devstral-small"));
    expect(agente).toEqual(expect.arrayContaining(["codigo", "agente"]));

    const simples = capacidadesDo(obter("llama-3-1-8b"));
    expect(simples).not.toContain("visao");
    expect(simples).not.toContain("video");
    expect(simples).not.toContain("audio");
  });
});
