import {
  HeadContent,
  Outlet,
  Scripts,
  createRootRoute,
} from "@tanstack/react-router";
import appCss from "../styles.css?url";
import { Layout } from "@/components/site";
import { Compass } from "lucide-react";

const metasBase = [
  { charSet: "utf-8" },
  { name: "viewport", content: "width=device-width, initial-scale=1" },
  { name: "theme-color", content: "#0a1424" },
];

const linksBase = [
  { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
  { rel: "stylesheet", href: appCss },
];

function PaginaNaoEncontrada() {
  return (
    <Layout>
      <main className="nao-encontrado">
        <p className="eyebrow">Erro 404</p>
        <h1>Essa rota ficou no escuro.</h1>
        <p>
          A página que você procura não existe neste retrato do catálogo. Volte
          ao farol e continue explorando os modelos.
        </p>
        <a className="header-cta" href="/">
          <Compass size={16} aria-hidden /> Voltar ao catálogo
        </a>
      </main>
    </Layout>
  );
}

export const Route = createRootRoute({
  head: () => ({
    meta: metasBase,
    links: linksBase,
  }),
  component: () => (
    <html lang="pt-BR" className="dark">
      <head>
        <HeadContent />
      </head>
      <body>
        <Outlet />
        <Scripts />
      </body>
    </html>
  ),
  notFoundComponent: PaginaNaoEncontrada,
});
