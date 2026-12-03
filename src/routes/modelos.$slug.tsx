import { createFileRoute } from "@tanstack/react-router";
import { Ficha, FichaNaoEncontrada } from "@/components/ficha";
import { Layout } from "@/components/site";
import { obterModelo } from "@/lib/models";

type FichaParams = { slug: string };

export const Route = createFileRoute("/modelos/$slug")({
  head: (ctx) => {
    const { slug } = ((ctx.match?.params ?? {}) as FichaParams) ?? { slug: "" };
    const modelo = obterModelo(slug);
    const titulo = modelo
      ? `${modelo.nome} — Farol de Modelos de IA`
      : "Modelo não encontrado — Farol de Modelos de IA";
    const descricao =
      modelo?.resumo ??
      "Catálogo editorial em português de modelos de IA com pesos disponíveis.";
    return {
      meta: [
        { title: titulo },
        { name: "description", content: descricao },
        { property: "og:title", content: titulo },
        { property: "og:description", content: descricao },
        { property: "og:image", content: "/farol-hero.png" },
      ],
    };
  },
  component: PaginaFicha,
});

function PaginaFicha() {
  const { slug } = Route.useParams();
  const modelo = obterModelo(slug);

  return (
    <Layout>
      {modelo ? <Ficha modelo={modelo} /> : <FichaNaoEncontrada slug={slug} />}
    </Layout>
  );
}
