import { createFileRoute } from "@tanstack/react-router";
import { Layout } from "@/components/site";
import { ModelCard } from "@/components/model-card";
import { comparacoes } from "@/lib/comparacoes";
import { obterModelo } from "@/lib/models";

export const Route = createFileRoute("/comparacoes")({
  head: () => ({
    meta: [
      { title: "Comparações entre modelos — Farol de Modelos de IA" },
      {
        name: "description",
        content:
          "Comparações práticas entre pares de modelos do catálogo: memória, licença, visão, código e quando escolher cada um.",
      },
    ],
  }),
  component: PaginaComparacoes,
});

function PaginaComparacoes() {
  const pares = comparacoes
    .map((c) => ({
      ...c,
      a: obterModelo(c.slugA),
      b: obterModelo(c.slugB),
    }))
    .filter((c) => c.a && c.b);

  return (
    <Layout>
      <main className="pagina">
        <div className="wrap">
          <div className="cabecalho-secao">
            <p className="eyebrow">Comparações</p>
            <h1>Comparações que valem a pena</h1>
            <p>
              Pares frequentes do catálogo, com veredito direto: memória,
              licença, capacidades e o cenário em que cada modelo compensa.
              Clique em qualquer card para abrir a ficha completa.
            </p>
          </div>

          {pares.map((c) => (
            <article key={`${c.slugA}-${c.slugB}`} className="comparacao">
              <h2>{c.titulo}</h2>
              <div className="comparacao-par">
                {c.a && <ModelCard modelo={c.a} />}
                {c.b && <ModelCard modelo={c.b} />}
              </div>
              <div className="veredito">
                <strong>Veredito:</strong> {c.veredito}
              </div>
            </article>
          ))}
        </div>
      </main>
    </Layout>
  );
}
