import {
  CAPACIDADES,
  capacidadesDo,
  type CapacidadeId,
} from "@/lib/capacidades";
import type { Modelo } from "@/lib/models";

/**
 * Tags coloridas de capacidade do modelo (texto, visão, vídeo, áudio,
 * código, raciocínio, agente). Cada item tem sua própria cor.
 */
export function CapacidadeTags({
  modelo,
  ocultar = [],
}: {
  modelo: Modelo;
  ocultar?: CapacidadeId[];
}) {
  const capacidades = capacidadesDo(modelo).filter(
    (id) => !ocultar.includes(id),
  );

  if (capacidades.length === 0) return null;

  return (
    <div className="cap-tags" aria-label="Capacidades do modelo">
      {capacidades.map((id) => {
        const info = CAPACIDADES[id];
        return (
          <span
            key={id}
            className="badge-cap"
            style={{ background: info.fundo, color: info.corTexto }}
            title={info.detalhe}
          >
            {info.nome}
          </span>
        );
      })}
    </div>
  );
}
