import { describe, expect, it } from "vitest";
import { CAPACIDADE_IDS, CAPACIDADES, capacidadesDo } from "./capacidades";
import { comparacoes } from "./comparacoes";
import {
  TIPOS_GERACAO,
  geracaoDaTipo,
  modelosGeracao,
  type TipoGeracao,
} from "./geracao";
import { modelos, obterModelo } from "./models";
import { rankingUgi } from "./ranking";

describe("geração — imagem, vídeo e áudio (Hugging Face)", () => {
  it("tem ao menos um modelo em cada tipo e cobre os tipos declarados", () => {
    const tipos = new Set(modelosGeracao.map((m) => m.tipo));
    expect(modelosGeracao.length).toBeGreaterThanOrEqual(6);
    for (const t of TIPOS_GERACAO) {
      expect(tipos.has(t.id)).toBe(true);
      expect(geracaoDaTipo(t.id).length).toBeGreaterThanOrEqual(1);
    }
    expect(tipos.size).toBe(TIPOS_GERACAO.length);
  });

  it("cada modelo tem identidade, licença, execução e ficha no HF", () => {
    const slugs = new Set<string>();
    for (const m of modelosGeracao) {
      expect(m.slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
      expect(slugs.has(m.slug)).toBe(false);
      slugs.add(m.slug);
      expect(m.nome.length).toBeGreaterThan(2);
      expect(m.autor.length).toBeGreaterThan(2);
      expect(m.lancamento).toMatch(/\d{4}/);
      expect(m.licenca.length).toBeGreaterThanOrEqual(3);
      expect(m.execucao.length).toBeGreaterThan(5);
      expect(m.memoriaEstimadaGb).toBeGreaterThan(0);
      expect(m.fonte).toMatch(/^https:\/\/huggingface\.co\//);
      expect(m.resumo.length).toBeGreaterThanOrEqual(20);
      expect(m.destaques.length).toBeGreaterThanOrEqual(3);
      expect(m.notasExecucao.length).toBeGreaterThanOrEqual(1);
      expect(m.revisadoEm).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    }
  });

  it("tipos válidos e nenhum gerador colide com o catálogo de LLMs", () => {
    const tipos: TipoGeracao[] = ["imagem", "video", "audio"];
    for (const m of modelosGeracao) {
      expect(tipos).toContain(m.tipo);
      expect(obterModelo(m.slug)).toBeUndefined();
      expect(modelos.some((x) => x.slug === m.slug)).toBe(false);
    }
  });
});

describe("capacidades de geração", () => {
  it("ids de geração existem no registro de cores", () => {
    for (const id of ["gera-imagem", "gera-video", "gera-audio"] as const) {
      expect(CAPACIDADES[id]).toBeDefined();
      expect(CAPACIDADES[id].fundo).toMatch(/^#[0-9a-f]{6}$/);
      expect(CAPACIDADES[id].corTexto).toMatch(/^#[0-9a-f]{6}$/);
    }
  });

  it("capacidadesDo continua cobrindo todos os LLMs com texto", () => {
    for (const m of modelos) {
      const caps = capacidadesDo(m);
      expect(caps.length).toBeGreaterThanOrEqual(1);
      expect(caps[0]).toBe("texto");
      for (const c of caps) {
        expect(CAPACIDADE_IDS).toContain(c);
        expect(CAPACIDADES[c]).toBeDefined();
      }
    }
  });
});

describe("comparações", () => {
  it("pares são distintos e apontam para fichas reais", () => {
    expect(comparacoes.length).toBeGreaterThanOrEqual(5);
    const vistos = new Set<string>();
    for (const c of comparacoes) {
      expect(c.slugA).not.toBe(c.slugB);
      const chave = [c.slugA, c.slugB].sort().join("+");
      expect(vistos.has(chave)).toBe(false);
      vistos.add(chave);
      expect(obterModelo(c.slugA)).toBeDefined();
      expect(obterModelo(c.slugB)).toBeDefined();
      expect(c.titulo.length).toBeGreaterThan(5);
      expect(c.veredito.length).toBeGreaterThanOrEqual(80);
    }
  });
});

describe("ranking UGI", () => {
  it("cobre ≥100 modelos do catálogo, sem repetição e em ordem decrescente", () => {
    expect(rankingUgi.length).toBeGreaterThanOrEqual(100);
    const slugs = new Set<string>();
    let anterior = Infinity;
    for (const p of rankingUgi) {
      expect(obterModelo(p.slug)).toBeDefined();
      expect(slugs.has(p.slug)).toBe(false);
      slugs.add(p.slug);
      expect(p.ugi).toBeGreaterThan(0);
      expect(p.raciocinio).toBeGreaterThanOrEqual(0);
      expect(p.respostas).toBeGreaterThanOrEqual(7);
      const soma = p.ugi + p.raciocinio;
      expect(soma).toBeLessThanOrEqual(anterior);
      anterior = soma;
    }
  });
});
