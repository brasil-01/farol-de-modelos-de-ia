import { useMemo, useState } from "react";
import {
  ArrowRight,
  Brain,
  Code2,
  Eye,
  Feather,
  Languages,
  MessageSquare,
  ScrollText,
  Search,
  ShieldOff,
  X,
  type LucideIcon,
} from "lucide-react";
import {
  categorias,
  modelos,
  modelosDaCategoria,
  type CategoriaId,
} from "@/lib/models";
import { ModelCard } from "./model-card";

const iconesCategoria: Record<CategoriaId, LucideIcon> = {
  geral: MessageSquare,
  raciocinio: Brain,
  codigo: Code2,
  compacto: Feather,
  visao: Eye,
  multilingue: Languages,
  "contexto-longo": ScrollText,
  "menos-recusas": ShieldOff,
};

export function IconeCategoria({
  id,
  size = 18,
}: {
  id: CategoriaId;
  size?: number;
}) {
  const Icone = iconesCategoria[id];
  return <Icone size={size} aria-hidden />;
}

export function Catalogo() {
  const [busca, setBusca] = useState("");
  const [ativa, setAtiva] = useState<CategoriaId | "todas">("todas");

  const filtrados = useMemo(() => {
    const q = busca.trim().toLowerCase();
    return modelos.filter((m) => {
      const okCategoria = ativa === "todas" || m.categorias.includes(ativa);
      const okBusca =
        !q ||
        [m.nome, m.autor, m.resumo, m.parametros, m.licenca]
          .join(" ")
          .toLowerCase()
          .includes(q);
      return okCategoria && okBusca;
    });
  }, [busca, ativa]);

  return (
    <>
      <section id="explorar" className="secao">
        <div className="wrap">
          <div className="cabecalho-secao">
            <p className="eyebrow">Explorar</p>
            <h2>Todos os modelos do catálogo</h2>
            <p>
              Filtre por categoria ou busque por nome. Cada ficha traz licença,
              contexto, memória estimada e um comando pronto para rodar
              localmente.
            </p>
          </div>

          <div className="barra-busca">
            <Search size={17} aria-hidden />
            <input
              type="search"
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
              placeholder="Buscar por nome, autor ou palavra-chave…"
              aria-label="Buscar modelos"
            />
            {busca && (
              <button
                type="button"
                className="botao-limpar"
                onClick={() => setBusca("")}
                aria-label="Limpar busca"
              >
                <X size={15} aria-hidden />
              </button>
            )}
          </div>

          <div
            className="chips"
            role="group"
            aria-label="Filtrar por categoria"
          >
            <button
              type="button"
              className="chip"
              data-ativa={ativa === "todas"}
              onClick={() => setAtiva("todas")}
            >
              Todas <span className="contador">({modelos.length})</span>
            </button>
            {categorias.map((c) => (
              <button
                key={c.id}
                type="button"
                className="chip"
                data-ativa={ativa === c.id}
                onClick={() => setAtiva(ativa === c.id ? "todas" : c.id)}
                title={c.resumo}
              >
                <IconeCategoria id={c.id} size={13} /> {c.nome}{" "}
                <span className="contador">
                  ({modelosDaCategoria(c.id).length})
                </span>
              </button>
            ))}
          </div>

          <p className="contagem-resultados">
            {filtrados.length === modelos.length
              ? `${modelos.length} modelos no catálogo`
              : `${filtrados.length} de ${modelos.length} modelos`}
          </p>

          {filtrados.length === 0 ? (
            <div className="vazio">
              Nenhum modelo encontrado. Tente outra busca ou categoria.
            </div>
          ) : (
            <div className="grade-modelos">
              {filtrados.map((m) => (
                <ModelCard key={m.slug} modelo={m} />
              ))}
            </div>
          )}
        </div>
      </section>

      <section id="categorias" className="secao">
        <div className="wrap">
          <div className="cabecalho-secao">
            <p className="eyebrow">Categorias</p>
            <h2>Compare por necessidade</h2>
            <p>
              As categorias podem se sobrepor — um mesmo modelo pode aparecer em
              várias. Clique em uma categoria para filtrar o catálogo.
            </p>
          </div>
          <div className="grade-categorias">
            {categorias.map((c) => (
              <a
                key={c.id}
                href="#explorar"
                className="cartao-categoria"
                onClick={() => setAtiva(c.id)}
              >
                <span className="cc-icone">
                  <IconeCategoria id={c.id} />
                </span>
                <h3>{c.nome}</h3>
                <p>{c.resumo}</p>
                <span className="cc-rodape">
                  Ver {modelosDaCategoria(c.id).length} modelos{" "}
                  <ArrowRight size={13} aria-hidden />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
