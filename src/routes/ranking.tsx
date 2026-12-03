import { createFileRoute } from "@tanstack/react-router";
import { Layout } from "@/components/site";
import { obterModelo, type Modelo } from "@/lib/models";
import { RANKING_FONTE, RANKING_METODO, rankingUgi } from "@/lib/ranking";

function num(v: number): string {
  return v.toLocaleString("pt-BR", {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  });
}

function modeloOuErro(slug: string): Modelo | undefined {
  return obterModelo(slug);
}

export const Route = createFileRoute("/ranking")({
  head: () => ({
    meta: [
      { title: "Ranking UGI dos modelos — Farol de Modelos de IA" },
      {
        name: "description",
        content:
          "Ranking dos modelos do catálogo no UGI Leaderboard: Uncensored IQ, raciocínio e respostas, com o mesmo método do hft.md.",
      },
    ],
  }),
  component: PaginaRanking,
});

function PaginaRanking() {
  const linhas = rankingUgi
    .map((p) => ({ ...p, modelo: modeloOuErro(p.slug) }))
    .filter((p): p is typeof p & { modelo: Modelo } => Boolean(p.modelo));

  return (
    <Layout>
      <main className="pagina">
        <div className="wrap">
          <div className="cabecalho-secao">
            <p className="eyebrow">Ranking</p>
            <h1>Ranking dos modelos no UGI Leaderboard</h1>
            <p>
              {linhas.length} fichas do catálogo pontuadas na mesma fonte e
              método do hft.md. {RANKING_METODO} Fonte: {RANKING_FONTE}.
            </p>
          </div>

          <div className="tabela-envolve">
            <table className="tabela-ranking">
              <thead>
                <tr>
                  <th scope="col">#</th>
                  <th scope="col">Modelo</th>
                  <th scope="col" className="num">
                    IQ (UGI)
                  </th>
                  <th scope="col" className="num">
                    Raciocínio
                  </th>
                  <th scope="col" className="num">
                    Respostas/10
                  </th>
                </tr>
              </thead>
              <tbody>
                {linhas.map((p, i) => (
                  <tr key={p.slug}>
                    <td>
                      <span className={`posicao${i < 3 ? " destaque" : ""}`}>
                        {i + 1}
                      </span>
                    </td>
                    <td>
                      <a className="link-fonte" href={`/modelos/${p.slug}`}>
                        {p.modelo.nome}
                      </a>
                      <span className="posicao-autor"> · {p.modelo.autor}</span>
                    </td>
                    <td className="num">
                      <strong>{num(p.ugi)}</strong>
                    </td>
                    <td className="num">{num(p.raciocinio)}</td>
                    <td className="num">{num(p.respostas)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="nota-metodologia">
            Scores do UGI Leaderboard de outubro de 2026 — relato do leaderboard
            e dos autores das variantes, não avaliação independente do Farol.
            Consulte sempre a ficha original antes de adotar um modelo.
          </p>
        </div>
      </main>
    </Layout>
  );
}
