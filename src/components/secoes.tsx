import {
  ArrowRight,
  Compass,
  ExternalLink,
  FileSearch,
  Search,
  ShieldCheck,
  Terminal,
  Zap,
} from "lucide-react";
import { ATUALIZADO_EM, categorias, formatarData, modelos } from "@/lib/models";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export function Hero() {
  return (
    <section className="hero">
      <img src="/farol-hero.png" alt="" aria-hidden className="hero-img" />
      <div className="hero-veil" aria-hidden />
      <div className="hero-inner wrap">
        <p className="eyebrow">Catálogo editorial · Pesos abertos</p>
        <h1>Mais clareza para escolher sua próxima IA.</h1>
        <p className="hero-lede">
          O Farol organiza modelos de IA com pesos disponíveis — do compacto que
          roda no seu computador ao gigante que precisa de servidor — em fichas
          em português, com licença, contexto, memória estimada e um comando
          pronto para rodar localmente.
        </p>
        <div className="hero-acoes">
          <a className="header-cta" href="#explorar">
            <Compass size={16} aria-hidden /> Explorar modelos{" "}
            <ArrowRight size={15} aria-hidden />
          </a>
          <a className="botao-fantasma" href="#como-funciona">
            Como funciona
          </a>
        </div>
        <p className="hero-stats">
          <span>
            <strong>{modelos.length}</strong> fichas curadas
          </span>
          <span>
            <strong>{categorias.length}</strong> categorias
          </span>
          <span>
            <strong>100%</strong> em português
          </span>
        </p>
      </div>
    </section>
  );
}

const passos = [
  {
    titulo: "Explore o catálogo",
    texto:
      "Navegue por categorias ou busque pelo nome do modelo — tudo em português, sem cadastro.",
    icone: Search,
  },
  {
    titulo: "Compare as fichas",
    texto:
      "Licença, contexto, parâmetros e memória estimada lado a lado, com link para a fonte original.",
    icone: FileSearch,
  },
  {
    titulo: "Rode localmente",
    texto:
      "Cada ficha traz um comando Ollama pronto para copiar e colar no seu terminal.",
    icone: Terminal,
  },
  {
    titulo: "Confira as fontes",
    texto:
      "Nada substitui a ficha oficial: versões, licenças e limites mudam com o tempo.",
    icone: ShieldCheck,
  },
];

export function ComoFunciona() {
  return (
    <section id="como-funciona" className="secao">
      <div className="wrap">
        <div className="cabecalho-secao">
          <p className="eyebrow">Como funciona</p>
          <h2>Do catálogo ao terminal em quatro passos</h2>
          <p>
            O Farol é um guia editorial, não uma loja: apresentamos o contexto
            de cada modelo e apontamos a fonte original para você decidir com
            autonomia.
          </p>
        </div>
        <div className="passos">
          {passos.map((p, i) => (
            <div key={p.titulo} className="passo">
              <span className="passo-numero" aria-hidden>
                {i + 1}
              </span>
              <span className="passo-icone">
                <p.icone size={18} aria-hidden />
              </span>
              <h3>{p.titulo}</h3>
              <p>{p.texto}</p>
            </div>
          ))}
        </div>
        <div className="notas-como">
          <span>
            <Zap size={14} aria-hidden /> Sem backend, sem cadastro, sem
            rastreamento
          </span>
          <span>
            <Terminal size={14} aria-hidden /> Exemplos com Ollama local
          </span>
          <span>
            <ExternalLink size={14} aria-hidden /> Sempre com link para a fonte
            original
          </span>
        </div>
      </div>
    </section>
  );
}

export function Metodologia() {
  return (
    <section id="metodologia" className="secao metodologia">
      <div className="wrap">
        <div className="cabecalho-secao">
          <p className="eyebrow">Fontes e metodologia</p>
          <h2>Como este catálogo é feito</h2>
        </div>
        <p>
          As fichas são montadas a partir das{" "}
          <strong>páginas oficiais dos autores</strong> e mantidas como retrato
          estático — o catálogo não se atualiza sozinho. Última revisão geral
          deste retrato: <strong>{formatarData(ATUALIZADO_EM)}</strong>.
        </p>
        <p>
          A categoria <strong>“Menos recusas”</strong> reúne versões que os
          próprios autores descrevem como menos propensas a recusar pedidos.
          Isso é relato dos autores, não avaliação independente — e nenhum
          relato aqui substitui testes com o seu próprio caso de uso.
        </p>
        <p>
          A <strong>memória estimada</strong> serve de orientação para a
          quantização indicada; requisitos variam com software, contexto,
          hardware e outros fatores. O <strong>contexto anunciado</strong> não
          garante que um determinado runtime ofereça a mesma janela. APIs de
          terceiros não são integradas: os exemplos usam Ollama localmente.
        </p>
        <Alert className="aviso-prototipo">
          <ShieldCheck className="size-4" />
          <AlertTitle>Protótipo para revisão antes da publicação</AlertTitle>
          <AlertDescription>
            Este catálogo é um retrato de referência com dados públicos. Antes
            de publicar, revise cada ficha na fonte original e configure URLs
            canônicas, sitemap, Search Console e políticas legais no domínio
            definitivo.
          </AlertDescription>
        </Alert>
      </div>
    </section>
  );
}
