import { useMemo, useState } from "react";
import {
  ArrowRight,
  Brain,
  Code2,
  Eye,
  ExternalLink,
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
  CAPACIDADE_IDS,
  CAPACIDADES,
  capacidadesDo,
  type CapacidadeId,
} from "@/lib/capacidades";
import {
  TIPOS_GERACAO,
  geracaoDaTipo,
  type ModeloGeracao,
} from "@/lib/geracao";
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

function CardGeracao({ g }: { g: ModeloGeracao }) {
  const capId =
    g.tipo === "imagem"
      ? "gera-imagem"
      : g.tipo === "video"
        ? "gera-video"
        : "gera-audio";
  const info = CAPACIDADES[capId];
  return (
    <div className="cartao-modelo cartao-geracao">
      <div>
        <div className="cm-nome">{g.nome}</div>
        <div className="cm-autor">
          {g.autor} · {g.lancamento}
        </div>
      </div>
      <div className="cap-tags">
        <span
          className="badge-cap"
          style={{ background: info.fundo, color: info.corTexto }}
          title={info.detalhe}
        >
          {info.nome}
        </span>
        <span className="badge-cat" title={g.licenca}>
          {g.licenca.split(" (")[0]}
        </span>
      </div>
      <div className="cm-specs">
        <div className="cm-spec">
          <span>Memória</span>
          <strong>≈ {g.memoriaEstimadaGb} GB</strong>
        </div>
        <div className="cm-spec cm-spec-largo">
          <span>Execução</span>
          <strong>{g.execucao}</strong>
        </div>
      </div>
      <p className="cm-resumo">{g.resumo}</p>
      <a
        className="cm-link"
        href={g.fonte}
        target="_blank"
        rel="noopener noreferrer"
      >
        Ficha no Hugging Face <ExternalLink size={13} aria-hidden />
      </a>
    </div>
  );
}

export function Catalogo() {
  const [busca, setBusca] = useState("");
  const [ativa, setAtiva] = useState<CategoriaId | "todas">("todas");
  const [capacidade, setCapacidade] = useState<CapacidadeId | "todas">("todas");

  const filtrados = useMemo(() => {
    const q = busca.trim().toLowerCase();
    return modelos.filter((m) => {
      const okCategoria = ativa === "todas" || m.categorias.includes(ativa);
      const okCapacidade =
        capacidade === "todas" || capacidadesDo(m).includes(capacidade);
      const okBusca =
        !q ||
        [m.nome, m.autor, m.resumo, m.parametros, m.licenca]
          .join(" ")
          .toLowerCase()
          .includes(q);
      return okCategoria && okCapacidade && okBusca;
    });
  }, [busca, ativa, capacidade]);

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

          <div
            className="chips chips-cap"
            role="group"
            aria-label="Filtrar por capacidade"
          >
            <span className="chips-rotulo">Precisa de:</span>
            <button
              type="button"
              className="chip"
              data-ativa={capacidade === "todas"}
              onClick={() => setCapacidade("todas")}
            >
              Tudo
            </button>
            {CAPACIDADE_IDS.map((id) => (
              <button
                key={id}
                type="button"
                className="chip"
                data-ativa={capacidade === id}
                onClick={() => setCapacidade(capacidade === id ? "todas" : id)}
                title={CAPACIDADES[id].detalhe}
              >
                {CAPACIDADES[id].nome}{" "}
                <span className="contador">
                  ({modelos.filter((m) => capacidadesDo(m).includes(id)).length}
                  )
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

      <section id="geracao" className="secao">
        <div className="wrap">
          <div className="cabecalho-secao">
            <p className="eyebrow">Geração</p>
            <h2>Modelos que criam imagem, vídeo e áudio</h2>
            <p>
              Descobertos no Hugging Face pela pipeline oficial e com licença
              verificada. Diferente das fichas Ollama, esses rodam por ComfyUI,
              diffusers ou repositórios oficiais — a ficha completa está no HF.
            </p>
          </div>

          {TIPOS_GERACAO.map((t) => (
            <div key={t.id} className="grupo-geracao">
              <h3>
                {t.nome}{" "}
                <span className="contador">({geracaoDaTipo(t.id).length})</span>
              </h3>
              <p className="grupo-geracao-desc">{t.descricao}</p>
              <div className="grade-modelos">
                {geracaoDaTipo(t.id).map((g) => (
                  <CardGeracao key={g.slug} g={g} />
                ))}
              </div>
            </div>
          ))}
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
