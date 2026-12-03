/**
 * Modelos de GERAÇÃO — imagem, vídeo e áudio — descobertos no Hugging Face
 * pela `pipeline_tag` oficial (text-to-image, text-to-video, TTS, ASR) e com
 * licença verificada na API do HF em 02/12/2026.
 *
 * São candidatos com pesos abertos/abertos-weights para rodar localmente;
 * a execução é por ComfyUI, diffusers ou repositórios oficiais (não Ollama).
 */
export type TipoGeracao = "imagem" | "video" | "audio";

export interface ModeloGeracao {
  slug: string;
  nome: string;
  autor: string;
  /** Mês/ano de lançamento (data de criação do repositório no HF) */
  lancamento: string;
  tipo: TipoGeracao;
  licenca: string;
  licencaUrl?: string;
  /** Estimativa de memória de execução, em GB */
  memoriaEstimadaGb: number;
  /** Como se roda localmente */
  execucao: string;
  /** Resumo editorial, 1–2 frases */
  resumo: string;
  destaques: string[];
  notasExecucao: string[];
  /** Ficha original no Hugging Face */
  fonte: string;
  revisadoEm: string;
}

export interface InfoTipo {
  id: TipoGeracao;
  nome: string;
  descricao: string;
}

export const TIPOS_GERACAO: InfoTipo[] = [
  {
    id: "imagem",
    nome: "Gera imagem",
    descricao:
      "Transformam texto (ou imagem) em imagens — arte, mockups, datasets.",
  },
  {
    id: "video",
    nome: "Gera vídeo",
    descricao: "Criam clipes a partir de texto ou de uma imagem de referência.",
  },
  {
    id: "audio",
    nome: "Áudio",
    descricao: "Sintetizam fala e transcrevem áudio — vozes e legendas locais.",
  },
];

export const modelosGeracao: ModeloGeracao[] = [
  {
    slug: "flux-1-schnell",
    nome: "FLUX.1-schnell",
    autor: "Black Forest Labs",
    lancamento: "Julho de 2024",
    tipo: "imagem",
    licenca: "Apache 2.0",
    licencaUrl: "https://www.apache.org/licenses/LICENSE-2.0",
    memoriaEstimadaGb: 12,
    execucao: "ComfyUI ou diffusers (Python) — inferência em 4 passos",
    resumo:
      "Versão destilada e rápida do FLUX.1: gera imagens de alta qualidade em apenas 4 passos, com licença Apache 2.0 — um dos pontos de partida mais populares para geração local.",
    destaques: [
      "4 passos de inferência: saída em segundos em GPU moderna",
      "Licença Apache 2.0, permissiva para uso comercial",
      "Excelente aderência a prompt e tipografia na imagem",
      "Ecossistema enorme de checkpoints e LoRAs da comunidade",
    ],
    notasExecucao: [
      "Cerca de 12 GB de VRAM em fp8/int8; em Q4 cabe em GPUs menores",
      "Roda no ComfyUI ou em diffusers (Python) — não há tag de Ollama",
      "Resolução padrão 1024×1024; passos extras melhoram detalhes",
    ],
    fonte: "https://huggingface.co/black-forest-labs/FLUX.1-schnell",
    revisadoEm: "2026-12-02",
  },
  {
    slug: "sd-3-5-large",
    nome: "Stable Diffusion 3.5 Large",
    autor: "Stability AI",
    lancamento: "Outubro de 2024",
    tipo: "imagem",
    licenca:
      "Stability AI Community License (gratuita dentro dos limites da licença)",
    memoriaEstimadaGb: 10,
    execucao: "ComfyUI ou diffusers (Python)",
    resumo:
      "Maior modelo da família SD3.5, com arquitetura de fluxo e boa composição de texto na imagem. A licença community é gratuita para a maioria dos usos, com limites de receita — leia os termos.",
    destaques: [
      "Boa composição e legibilidade de texto na imagem",
      "Licença community gratuita dentro dos limites anunciados",
      "Suporte a ControlNet e in-painting no ecossistema ComfyUI",
      "Também existe a variante Large Turbo (menos passos)",
    ],
    notasExecucao: [
      "Cerca de 10 GB de VRAM com otimizações; 16 GB em fp16 cheio",
      "Confira os limites da licença antes de uso comercial em escala",
      "Não há tag de Ollama: use ComfyUI ou diffusers",
    ],
    fonte: "https://huggingface.co/stabilityai/stable-diffusion-3.5-large",
    revisadoEm: "2026-12-02",
  },
  {
    slug: "janus-pro-7b",
    nome: "Janus-Pro-7B",
    autor: "DeepSeek",
    lancamento: "Janeiro de 2025",
    tipo: "imagem",
    licenca: "MIT",
    licencaUrl: "https://opensource.org/license/mit",
    memoriaEstimadaGb: 8,
    execucao: "Transformers ou diffusers (Python)",
    resumo:
      "Arquitetura unificada da DeepSeek que ao mesmo tempo entende e gera imagens em um só modelo de 7 B — útil para fluxos que misturam leitura de imagem e criação de imagem.",
    destaques: [
      "Licença MIT — uma das mais permissivas entre modelos multimodais",
      "Geração e leitura de imagens no mesmo modelo",
      "7 B: roda em GPUs de consumo com quantização",
      "Bom custo-benefício para protótipos de visão + geração",
    ],
    notasExecucao: [
      "Cerca de 8 GB em inferência otimizada; mais em fp16 cheio",
      "Roda via Transformers/diffusers — não há tag oficial de Ollama",
      "Qualidade de imagem abaixo de FLUX/SD3.5 para arte exigente",
    ],
    fonte: "https://huggingface.co/deepseek-ai/Janus-Pro-7B",
    revisadoEm: "2026-12-02",
  },
  {
    slug: "wan-2-1-t2v-14b",
    nome: "Wan2.1 T2V 14B",
    autor: "Alibaba (Wan Team)",
    lancamento: "Fevereiro de 2025",
    tipo: "video",
    licenca: "Apache 2.0",
    licencaUrl: "https://www.apache.org/licenses/LICENSE-2.0",
    memoriaEstimadaGb: 24,
    execucao: "ComfyUI ou repositório oficial Wan (Python)",
    resumo:
      "Gerador de vídeo texto-para-vídeo com licença Apache 2.0 e 14 B: clipes curtos com boa coerência de movimento — um dos modelos de vídeo open mais usados localmente.",
    destaques: [
      "Licença Apache 2.0, permissiva para uso comercial",
      "Texto para vídeo e imagem para vídeo na mesma família",
      "Boa coerência de movimento para o tamanho (14 B)",
      "Suporte no ComfyUI com workflows prontos da comunidade",
    ],
    notasExecucao: [
      "Cerca de 24 GB de VRAM na versão cheia; há quantizações e offload",
      "Geração de vídeo é pesada: espere minutos por clipe em GPU de consumo",
      "Não há tag de Ollama — use ComfyUI ou o repo oficial",
    ],
    fonte: "https://huggingface.co/Wan-AI/Wan2.1-T2V-14B",
    revisadoEm: "2026-12-02",
  },
  {
    slug: "hunyuan-video",
    nome: "HunyuanVideo",
    autor: "Tencent",
    lancamento: "Dezembro de 2024",
    tipo: "video",
    licenca: "Licença Community do Hunyuan (Tencent) — confira os termos",
    memoriaEstimadaGb: 45,
    execucao: "Repositório oficial ou ComfyUI (Python)",
    resumo:
      "Modelo de vídeo de 13 B da Tencent, referência open na época do lançamento por qualidade de movimento e textura. Exige bastante memória — há caminhos com offload e quantização.",
    destaques: [
      "Qualidade de vídeo entre as melhores do mundo open na época",
      "13 B com boa fidelidade a prompts detalhados",
      "Suporte amplo no ComfyUI, com workflows da comunidade",
      "Pesos disponíveis para uso e pesquisas sob a licença community",
    ],
    notasExecucao: [
      "Cerca de 45 GB na versão cheia; use offload/quantização em GPUs menores",
      "Licença própria da Tencent: leia antes de uso comercial",
      "Rendimentos variam com resolução, frames e passos",
    ],
    fonte: "https://huggingface.co/tencent/HunyuanVideo",
    revisadoEm: "2026-12-02",
  },
  {
    slug: "ltx-video",
    nome: "LTX-Video",
    autor: "Lightricks",
    lancamento: "Outubro de 2024",
    tipo: "video",
    licenca: "Licença LTXV Open Weights — confira os termos",
    memoriaEstimadaGb: 10,
    execucao: "ComfyUI ou repositório Lightricks (Python)",
    resumo:
      "Modelo de vídeo leve, focado em velocidade: gera clipes curtos a partir de texto ou de uma imagem com pouca memória — bom candidato para experimentar vídeo localmente sem servidor dedicado.",
    destaques: [
      "Leve: cerca de 10 GB — viável em GPUs de consumo",
      "Texto para vídeo e imagem para vídeo",
      "Derivados e atualizações contínuos da Lightricks",
      "Boa porta de entrada para vídeo local",
    ],
    notasExecucao: [
      "Qualidade abaixo de HunyuanVideo/Wan para produção exigente",
      "Confira a licença LTXV antes de uso comercial",
      "Roda no ComfyUI com workflows oficiais",
    ],
    fonte: "https://huggingface.co/Lightricks/LTX-Video",
    revisadoEm: "2026-12-02",
  },
  {
    slug: "kokoro-82m",
    nome: "Kokoro-82M",
    autor: "hexgrad",
    lancamento: "Dezembro de 2024",
    tipo: "audio",
    licenca: "Apache 2.0",
    licencaUrl: "https://www.apache.org/licenses/LICENSE-2.0",
    memoriaEstimadaGb: 1,
    execucao: "kokoro-onnx ou pacote Python (roda em CPU)",
    resumo:
      "Síntese de fala com apenas 82 M de parâmetros: vozes naturais em vários idiomas rodando em CPU — o caminho mais leve para ter locução local em apps e protótipos.",
    destaques: [
      "82 M de parâmetros: roda em CPU sem GPU dedicada",
      "Licença Apache 2.0",
      "Várias vozes e estilos de leitura",
      "Perfis de latência baixa, ideal para tempo real",
    ],
    notasExecucao: [
      "Cerca de 1 GB em memória — roda em qualquer máquina",
      "Não há tag oficial de Ollama: use kokoro-onnx ou o repo",
      "A qualidade por idioma varia — teste a voz em português antes de adotar",
    ],
    fonte: "https://huggingface.co/hexgrad/Kokoro-82M",
    revisadoEm: "2026-12-02",
  },
  {
    slug: "whisper-large-v3-turbo",
    nome: "Whisper large-v3-turbo",
    autor: "OpenAI",
    lancamento: "Outubro de 2024",
    tipo: "audio",
    licenca: "MIT",
    licencaUrl: "https://opensource.org/license/mit",
    memoriaEstimadaGb: 2,
    execucao: "whisper.cpp, faster-whisper ou transformers (Python)",
    resumo:
      "Transcrição e legendagem de áudio (STT) com a familiar acurácia do Whisper, em versão turbo bem mais rápida — não gera áudio, mas resolve voz para texto localmente.",
    destaques: [
      "Transcrição com timestamps em dezenas de idiomas (inclusive português)",
      "Licença MIT",
      "Turbo: muito mais rápido que o large-v3 original",
      "Roda em CPU com whisper.cpp ou faster-whisper",
    ],
    notasExecucao: [
      "É transcrição (STT), não síntese de fala — para gerar áudio use Kokoro",
      "Cerca de 2 GB em memória",
      "Acuracy cai com ruído forte e sobreposição de falantes",
    ],
    fonte: "https://huggingface.co/openai/whisper-large-v3-turbo",
    revisadoEm: "2026-12-02",
  },
];

export function geracaoDaTipo(tipo: TipoGeracao): ModeloGeracao[] {
  return modelosGeracao.filter((m) => m.tipo === tipo);
}

export function totalGeracao(): number {
  return modelosGeracao.length;
}
