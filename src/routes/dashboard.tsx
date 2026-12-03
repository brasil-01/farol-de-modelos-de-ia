import { createFileRoute } from "@tanstack/react-router";
import { Layout } from "@/components/site";
import {
  CAPACIDADES,
  capacidadesDo,
  type CapacidadeId,
} from "@/lib/capacidades";
import { TIPOS_GERACAO, geracaoDaTipo, totalGeracao } from "@/lib/geracao";
import { ATUALIZADO_EM, categorias, modelos } from "@/lib/models";
import { RANKING_FONTE, rankingUgi } from "@/lib/ranking";

const FAIXAS = [
  { rotulo: "Até 5 GB", teste: (g: number) => g <= 5 },
  { rotulo: "5–8 GB", teste: (g: number) => g > 5 && g <= 8 },
  { rotulo: "8–16 GB", teste: (g: number) => g > 8 && g <= 16 },
  { rotulo: "16–24 GB", teste: (g: number) => g > 16 && g <= 24 },
  { rotulo: "Mais de 24 GB", teste: (g: number) => g > 24 },
];

function Barra({
  rotulo,
  valor,
  max,
}: {
  rotulo: string;
  valor: number;
  max: number;
}) {
  const pct = max > 0 ? Math.round((valor / max) * 100) : 0;
  return (
    <div className="dash-barra-linha">
      <span>{rotulo}</span>
      <div className="dash-barra" aria-hidden>
        <span style={{ width: `${pct}%` }} />
      </div>
      <strong>{valor}</strong>
    </div>
  );
}

export const Route = createFileRoute("/dashboard")({
  head: () => ({
    meta: [
      { title: "Dashboard dos modelos — Farol de Modelos de IA" },
      {
        name: "description",
        content:
          "Painel com o catálogo: totais, categorias, capacidades, faixas de memória, modelos de geração e o topo do ranking UGI.",
      },
    ],
  }),
  component: PaginaDashboard,
});

function PaginaDashboard() {
  const totalLlms = modelos.length;
  const totalGerados = totalGeracao();
  const total = totalLlms + totalGerados;

  const porCategoria = categorias
    .map((c) => ({
      rotulo: c.nome,
      valor: modelos.filter((m) => m.categorias.includes(c.id)).length,
    }))
    .sort((a, b) => b.valor - a.valor);
  const maxCat = porCategoria[0]?.valor ?? 1;

  const porCapacidade: { id: CapacidadeId; valor: number }[] = (
    Object.keys(CAPACIDADES) as CapacidadeId[]
  )
    .map((id) => ({
      id,
      valor: modelos.filter((m) => capacidadesDo(m).includes(id)).length,
    }))
    .filter((c) => c.valor > 0);
  const maxCap = Math.max(...porCapacidade.map((c) => c.valor), 1);

  const porFaixa = FAIXAS.map((f) => ({
    rotulo: f.rotulo,
    valor: modelos.filter((m) => f.teste(m.memoriaEstimadaGb)).length,
  }));
  const maxFaixa = Math.max(...porFaixa.map((f) => f.valor), 1);

  const revisadasHoje = modelos.filter(
    (m) => m.revisadoEm === ATUALIZADO_EM,
  ).length;
  const topo = rankingUgi.slice(0, 10);

  const stats = [
    { valor: total, rotulo: "modelos no total" },
    { valor: totalLlms, rotulo: "fichas de chat/LLM" },
    { valor: totalGerados, rotulo: "geradores (imagem/vídeo/áudio)" },
    { valor: rankingUgi.length, rotulo: "pontuados no UGI" },
    { valor: categorias.length, rotulo: "categorias" },
    { valor: revisadasHoje, rotulo: `revisadas em ${ATUALIZADO_EM}` },
  ];

  return (
    <Layout>
      <main className="pagina">
        <div className="wrap">
          <div className="cabecalho-secao">
            <p className="eyebrow">Dashboard</p>
            <h1>O catálogo em um painel</h1>
            <p>
              Panorama geral do Farol: totais, distribuições por categoria,
              capacidade e memória, modelos de geração e o topo do ranking UGI.
            </p>
          </div>

          <div className="dash-grid">
            {stats.map((s) => (
              <div key={s.rotulo} className="dash-stat">
                <strong>{s.valor}</strong>
                <span>{s.rotulo}</span>
              </div>
            ))}
          </div>

          <div className="dash-colunas">
            <section className="dash-painel">
              <h2>Por categoria</h2>
              {porCategoria.map((c) => (
                <Barra
                  key={c.rotulo}
                  rotulo={c.rotulo}
                  valor={c.valor}
                  max={maxCat}
                />
              ))}
            </section>

            <section className="dash-painel">
              <h2>Por capacidade</h2>
              {porCapacidade.map((c) => (
                <Barra
                  key={c.id}
                  rotulo={CAPACIDADES[c.id].nome}
                  valor={c.valor}
                  max={maxCap}
                />
              ))}
            </section>

            <section className="dash-painel">
              <h2>Memória (LLMs)</h2>
              {porFaixa.map((f) => (
                <Barra
                  key={f.rotulo}
                  rotulo={f.rotulo}
                  valor={f.valor}
                  max={maxFaixa}
                />
              ))}
            </section>

            <section className="dash-painel">
              <h2>Modelos de geração</h2>
              {TIPOS_GERACAO.map((t) => (
                <Barra
                  key={t.id}
                  rotulo={t.nome}
                  valor={geracaoDaTipo(t.id).length}
                  max={Math.max(
                    ...TIPOS_GERACAO.map((x) => geracaoDaTipo(x.id).length),
                    1,
                  )}
                />
              ))}
              <p className="dash-nota">
                Descobertos no Hugging Face pela pipeline oficial; executados
                via ComfyUI/diffusers, não Ollama.
              </p>
            </section>
          </div>

          <section className="dash-painel dash-topo">
            <h2>Top 10 do ranking UGI</h2>
            <p className="dash-nota">{RANKING_FONTE}</p>
            <ol className="dash-topo-lista">
              {topo.map((p, i) => (
                <li key={p.slug}>
                  <span className={`posicao${i < 3 ? " destaque" : ""}`}>
                    {i + 1}
                  </span>
                  <a className="link-fonte" href={`/modelos/${p.slug}`}>
                    {p.slug
                      .split("-")
                      .map((w) =>
                        w.length <= 2
                          ? w.toUpperCase()
                          : w[0].toUpperCase() + w.slice(1),
                      )
                      .join(" ")}
                  </a>
                  <span className="dash-topo-score">
                    IQ{" "}
                    {p.ugi.toLocaleString("pt-BR", {
                      minimumFractionDigits: 1,
                    })}{" "}
                    ·{" "}
                    {p.respostas.toLocaleString("pt-BR", {
                      minimumFractionDigits: 1,
                    })}{" "}
                    resp./10
                  </span>
                </li>
              ))}
            </ol>
          </section>
        </div>
      </main>
    </Layout>
  );
}
