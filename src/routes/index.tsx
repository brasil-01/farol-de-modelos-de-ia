import { createFileRoute } from "@tanstack/react-router";
import { Catalogo } from "@/components/catalogo";
import { ComoFunciona, Hero, Metodologia } from "@/components/secoes";
import { Layout } from "@/components/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        title: "Farol de Modelos de IA — clareza para escolher sua próxima IA",
      },
      {
        name: "description",
        content:
          "Catálogo editorial em português de modelos de IA com pesos disponíveis: licenças, contexto, memória estimada e comandos Ollama para rodar localmente.",
      },
      {
        property: "og:title",
        content: "Farol de Modelos de IA",
      },
      {
        property: "og:description",
        content:
          "Modelos com pesos disponíveis em fichas editoriais em português — licença, contexto, memória estimada e execução local.",
      },
      {
        property: "og:image",
        content: "/farol-hero.png",
      },
    ],
  }),
  component: () => (
    <Layout>
      <Hero />
      <Catalogo />
      <ComoFunciona />
      <Metodologia />
    </Layout>
  ),
});
