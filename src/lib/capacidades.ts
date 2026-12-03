/**
 * Capacidades por modelo — o que cada ficha sabe fazer:
 * gerar texto, aceitar imagem/vídeo/áudio, programar, raciocinar ou agir
 * com ferramentas.
 *
 * As tags são DERIVADAS dos sinais já curados no catálogo
 * (`categorias`, nome/slug) e de fatos conhecidos das famílias, com
 * listas explícitas para os casos pontuais (áudio/vídeo). Nada é
 * copiado de terceiros.
 */
import type { Modelo } from "./models";

export type CapacidadeId =
  | "texto"
  | "visao"
  | "video"
  | "audio"
  | "codigo"
  | "raciocinio"
  | "agente"
  | "gera-imagem"
  | "gera-video"
  | "gera-audio";

export interface CapacidadeInfo {
  id: CapacidadeId;
  nome: string;
  /** Fundo sólido (pastel) da tag */
  fundo: string;
  /** Cor do texto sobre o fundo */
  corTexto: string;
  /** Explicação exibida ao passar o mouse */
  detalhe: string;
}

export const CAPACIDADES: Record<CapacidadeId, CapacidadeInfo> = {
  texto: {
    id: "texto",
    nome: "Texto",
    fundo: "#bbf7d0",
    corTexto: "#14532d",
    detalhe: "Gera respostas em texto",
  },
  visao: {
    id: "visao",
    nome: "Visão",
    fundo: "#ddd6fe",
    corTexto: "#4c1d95",
    detalhe: "Aceita imagens como entrada",
  },
  video: {
    id: "video",
    nome: "Vídeo",
    fundo: "#fecaca",
    corTexto: "#7f1d1d",
    detalhe: "Aceita vídeo como entrada",
  },
  audio: {
    id: "audio",
    nome: "Áudio",
    fundo: "#fed7aa",
    corTexto: "#7c2d12",
    detalhe: "Aceita áudio como entrada",
  },
  codigo: {
    id: "codigo",
    nome: "Código",
    fundo: "#bfdbfe",
    corTexto: "#1e3a8a",
    detalhe: "Forte em gerar e revisar código",
  },
  raciocinio: {
    id: "raciocinio",
    nome: "Raciocínio",
    fundo: "#fef08a",
    corTexto: "#713f12",
    detalhe: "Modo de raciocínio explícito (thinking)",
  },
  agente: {
    id: "agente",
    nome: "Agente",
    fundo: "#fbcfe8",
    corTexto: "#831843",
    detalhe: "Chamada de ferramentas e uso em agentes",
  },
  "gera-imagem": {
    id: "gera-imagem",
    nome: "Gera imagem",
    fundo: "#0e7490",
    corTexto: "#ecfeff",
    detalhe: "Modelo de geração de imagens",
  },
  "gera-video": {
    id: "gera-video",
    nome: "Gera vídeo",
    fundo: "#6d28d9",
    corTexto: "#f5f3ff",
    detalhe: "Modelo de geração de vídeos",
  },
  "gera-audio": {
    id: "gera-audio",
    nome: "Áudio",
    fundo: "#b45309",
    corTexto: "#fffbeb",
    detalhe: "Síntese ou transcrição de áudio",
  },
};

/** Ordem de exibição das tags (capacidades dos LLMs do catálogo) */
export const CAPACIDADE_IDS: CapacidadeId[] = [
  "texto",
  "visao",
  "video",
  "audio",
  "codigo",
  "raciocinio",
  "agente",
];

/** Modelos com entrada de áudio confirmada (família/pinçado na ficha) */
const COM_AUDIO = new Set(["gemma3n-e4b"]);

/** Modelos com entrada de vídeo confirmada (demais: família Qwen-VL e Gemma 4) */
const COM_VIDEO = new Set(["qwen2-5-vl-7b"]);

/**
 * Famílias com chamada de ferramentas documentada (herdada pelas variantes
 * "menos recusas" da mesma base). Regex aplicada ao slug.
 */
const FAMILIAS_AGENTE =
  /gpt-oss|qwen[0-9]|llama-[34]|l3-|deepseek-v3|hermes|command-r|devstral|bonsai|inkling|mistral-small|magistral|glm-?4|gemma-4|gpt-4o-distil/;

export function capacidadesDo(modelo: Modelo): CapacidadeId[] {
  const slug = modelo.slug;
  const nome = modelo.nome.toLowerCase();
  const caps = new Set<CapacidadeId>(["texto"]);

  if (
    modelo.categorias.includes("visao") ||
    /(^|[-\s])vl\b|vision/.test(nome)
  ) {
    caps.add("visao");
  }
  if (COM_VIDEO.has(slug) || /qwen[0-9.]*-vl|gemma-4/.test(slug)) {
    caps.add("video");
  }
  if (COM_AUDIO.has(slug)) {
    caps.add("audio");
  }
  if (modelo.categorias.includes("codigo") || /coder|codex|code/.test(nome)) {
    caps.add("codigo");
  }
  if (modelo.categorias.includes("raciocinio")) {
    caps.add("raciocinio");
  }
  if (FAMILIAS_AGENTE.test(slug) || /agent/.test(nome)) {
    caps.add("agente");
  }

  return CAPACIDADE_IDS.filter((id) => caps.has(id));
}
