import { useState } from "react";
import {
  Check,
  Compass,
  Copy,
  ExternalLink,
  Info,
  Scale,
  Search,
  Terminal,
} from "lucide-react";
import {
  formatarData,
  nomeCategoria,
  modelosRelacionados,
  type Modelo,
} from "@/lib/models";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { ModelCard } from "./model-card";
import { CapacidadeTags } from "./capacidade-tags";

function CopiarComando({ comando }: { comando: string }) {
  const [copiado, setCopiado] = useState(false);

  async function copiar() {
    try {
      await navigator.clipboard.writeText(comando);
    } catch {
      const area = document.createElement("textarea");
      area.value = comando;
      document.body.appendChild(area);
      area.select();
      document.execCommand("copy");
      document.body.removeChild(area);
    }
    setCopiado(true);
    window.setTimeout(() => setCopiado(false), 2000);
  }

  return (
    <button
      type="button"
      className="botao-copiar"
      onClick={copiar}
      aria-label="Copiar comando"
    >
      {copiado ? (
        <Check size={15} aria-hidden />
      ) : (
        <Copy size={15} aria-hidden />
      )}
    </button>
  );
}

export function Ficha({ modelo }: { modelo: Modelo }) {
  const relacionados = modelosRelacionados(modelo, 3);

  return (
    <main className="ficha">
      <div className="wrap">
        <Breadcrumb className="ficha-breadcrumb">
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink asChild>
                <a href="/">Início</a>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink asChild>
                <a href="/#explorar">Modelos</a>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>{modelo.nome}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <header className="ficha-cabecalho">
          <div className="cm-badges">
            {modelo.categorias.map((c) => (
              <span
                key={c}
                className={`badge-cat${c === "menos-recusas" ? " menos-recusas" : ""}`}
              >
                {nomeCategoria(c)}
              </span>
            ))}
          </div>
          <div className="ficha-capacidades">
            <span className="cap-titulo">Capacidades</span>
            <CapacidadeTags modelo={modelo} />
          </div>
          <h1>{modelo.nome}</h1>
          <p className="ficha-meta">
            <span>{modelo.autor}</span>
            <span aria-hidden>·</span>
            <span>Lançamento: {modelo.lancamento}</span>
            <span aria-hidden>·</span>
            <span>Ficha revisada em {formatarData(modelo.revisadoEm)}</span>
          </p>
          <div className="ficha-acoes">
            <Button asChild>
              <a href={modelo.fonte} target="_blank" rel="noopener noreferrer">
                Fonte original <ExternalLink size={14} />
              </a>
            </Button>
            <Button asChild variant="outline">
              <a href="/#explorar">
                <Compass size={14} /> Voltar ao catálogo
              </a>
            </Button>
          </div>
        </header>

        <div className="ficha-grid">
          <div className="ficha-main">
            <p className="ficha-lede">{modelo.resumo}</p>

            <h2>Destaques</h2>
            <ul className="lista-destaques">
              {modelo.destaques.map((d) => (
                <li key={d}>
                  <Check size={15} aria-hidden />
                  <span>{d}</span>
                </li>
              ))}
            </ul>

            <h2>Como rodar localmente</h2>
            <div className="bloco-codigo">
              <Terminal size={16} className="terminal-icone" aria-hidden />
              <code>{modelo.comando}</code>
              <CopiarComando comando={modelo.comando} />
            </div>
            <ul className="lista-notas">
              {modelo.notasExecucao.map((n) => (
                <li key={n}>
                  <Info size={14} aria-hidden />
                  <span>{n}</span>
                </li>
              ))}
            </ul>

            <Alert className="aviso-ficha">
              <Scale className="size-4" />
              <AlertTitle>Memória e contexto são estimativas</AlertTitle>
              <AlertDescription>
                A memória indicada orienta a quantização {modelo.quantizacao};
                requisitos variam com software, contexto, hardware e outros
                fatores. O contexto anunciado pelo autor não garante a mesma
                janela em cada runtime. Confira sempre a{" "}
                <a
                  className="link-fonte"
                  href={modelo.fonte}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  ficha original
                </a>
                .
              </AlertDescription>
            </Alert>
          </div>

          <aside className="painel">
            <h2>Ficha técnica</h2>
            <dl className="spec-lista">
              <div className="spec-linha">
                <dt>Parâmetros</dt>
                <dd>{modelo.parametros}</dd>
              </div>
              <div className="spec-linha">
                <dt>Contexto</dt>
                <dd>{modelo.contexto}</dd>
              </div>
              <div className="spec-linha">
                <dt>Licença</dt>
                <dd>
                  {modelo.licencaUrl ? (
                    <a
                      className="link-fonte"
                      href={modelo.licencaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {modelo.licenca}
                    </a>
                  ) : (
                    modelo.licenca
                  )}
                </dd>
              </div>
              <div className="spec-linha">
                <dt>Memória estimada</dt>
                <dd>
                  ≈ {modelo.memoriaEstimadaGb} GB · {modelo.quantizacao}
                </dd>
              </div>
              <div className="spec-linha">
                <dt>Lançamento</dt>
                <dd>{modelo.lancamento}</dd>
              </div>
              <div className="spec-linha">
                <dt>Fonte</dt>
                <dd>
                  <a
                    className="link-fonte"
                    href={modelo.fonte}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Ficha oficial do autor
                  </a>
                </dd>
              </div>
            </dl>
          </aside>
        </div>

        <section className="ficha-relacionados">
          <h2>Modelos relacionados</h2>
          <div className="grade-relacionados">
            {relacionados.map((m) => (
              <ModelCard key={m.slug} modelo={m} />
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}

export function FichaNaoEncontrada({ slug }: { slug: string }) {
  return (
    <main className="nao-encontrado">
      <p className="eyebrow">Rota sem sinal</p>
      <h1>Modelo não encontrado</h1>
      <p>
        Nenhuma ficha corresponde a <code>/{slug}</code> neste retrato do
        catálogo. Volte à página inicial para explorar os modelos disponíveis.
      </p>
      <Button asChild>
        <a href="/#explorar">
          <Search size={14} /> Explorar o catálogo
        </a>
      </Button>
    </main>
  );
}
