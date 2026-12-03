import { ArrowRight, Cpu, Gauge, MemoryStick } from "lucide-react";
import { nomeCategoria, type Modelo } from "@/lib/models";
import { CapacidadeTags } from "./capacidade-tags";

export function ModelCard({ modelo }: { modelo: Modelo }) {
  return (
    <a href={`/modelos/${modelo.slug}`} className="cartao-modelo">
      <div>
        <div className="cm-nome">{modelo.nome}</div>
        <div className="cm-autor">
          {modelo.autor} · {modelo.lancamento}
        </div>
      </div>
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
      <CapacidadeTags modelo={modelo} ocultar={["texto"]} />
      <div className="cm-specs">
        <div className="cm-spec">
          <span>
            <Cpu size={11} aria-hidden /> Parâmetros
          </span>
          <strong>{modelo.parametros}</strong>
        </div>
        <div className="cm-spec">
          <span>
            <Gauge size={11} aria-hidden /> Contexto
          </span>
          <strong>{modelo.contexto}</strong>
        </div>
        <div className="cm-spec">
          <span>
            <MemoryStick size={11} aria-hidden /> Memória
          </span>
          <strong>≈ {modelo.memoriaEstimadaGb} GB</strong>
        </div>
      </div>
      <p className="cm-resumo">{modelo.resumo}</p>
      <span className="cm-link">
        Ver ficha completa <ArrowRight size={14} aria-hidden />
      </span>
    </a>
  );
}
