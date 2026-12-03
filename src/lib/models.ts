/**
 * Catálogo editorial do Farol de Modelos de IA.
 *
 * Este arquivo é um retrato estático: revise cada ficha contra a fonte
 * original antes de publicar. Disponibilidade, licenças e versões podem mudar.
 *
 * - `memoriaEstimadaGb` orienta a escolha da quantização indicada; requisitos
 *   variam com software, contexto, hardware e outros fatores.
 * - A categoria "menos-recusas" reúne versões que os próprios AUTORES descrevem
 *   como menos propensas a recusas — relato dos autores, não avaliação
 *   independente.
 * - Contexto anunciado não garante que um runtime ofereça a mesma janela.
 */

export type CategoriaId =
  | "geral"
  | "raciocinio"
  | "codigo"
  | "compacto"
  | "visao"
  | "multilingue"
  | "contexto-longo"
  | "menos-recusas";

export interface CategoriaInfo {
  id: CategoriaId;
  nome: string;
  resumo: string;
}

export interface Modelo {
  /** Slug amigável para URL, usado em /modelos/<slug> */
  slug: string;
  nome: string;
  autor: string;
  /** Mês/ano de lançamento, para contexto editorial */
  lancamento: string;
  /** Ex.: "70 B (denso)" ou "109 B totais · 17 B ativos (MoE)" */
  parametros: string;
  licenca: string;
  licencaUrl?: string;
  /** Janela de contexto anunciada pelo autor */
  contexto: string;
  categorias: CategoriaId[];
  /** Estimativa de memória para a quantização indicada, em GB */
  memoriaEstimadaGb: number;
  /** Quantização de referência (ex.: "Q4_K_M (GGUF)") */
  quantizacao: string;
  /** Comando pronto para Ollama local */
  comando: string;
  /** Resumo editorial, 1–2 frases */
  resumo: string;
  destaques: string[];
  /** Notas práticas de execução e responsabilidade */
  notasExecucao: string[];
  /** Ficha original do autor */
  fonte: string;
  /** Data da última revisão da ficha, em ISO yyyy-mm-dd */
  revisadoEm: string;
}

/** Data da última revisão geral do retrato. */
export const ATUALIZADO_EM = "2026-12-02";

export const categorias: CategoriaInfo[] = [
  {
    id: "geral",
    nome: "Uso geral",
    resumo:
      "Assistentes equilibrados para conversa, redação e tarefas do dia a dia.",
  },
  {
    id: "raciocinio",
    nome: "Raciocínio",
    resumo:
      "Modelos treinados para pensar passo a passo antes de responder: matemática, lógica e análise.",
  },
  {
    id: "codigo",
    nome: "Código",
    resumo: "Fortes em gerar, revisar e explicar código.",
  },
  {
    id: "compacto",
    nome: "Compactos",
    resumo:
      "Cabem em computadores pessoais — úteis para rodar em casa, sem servidor dedicado.",
  },
  {
    id: "visao",
    nome: "Visão",
    resumo: "Aceitam imagens além de texto (multimodais).",
  },
  {
    id: "multilingue",
    nome: "Multilíngue",
    resumo: "Bom desempenho em vários idiomas, incluindo português.",
  },
  {
    id: "contexto-longo",
    nome: "Contexto longo",
    resumo: "Janelas de contexto grandes, para documentos e sessões extensas.",
  },
  {
    id: "menos-recusas",
    nome: "Menos recusas",
    resumo:
      "Versões que os próprios autores descrevem como menos propensas a recusar pedidos. É relato dos autores, não avaliação independente — use com responsabilidade.",
  },
];

export const modelos: Modelo[] = [
  {
    slug: "llama-3-3-70b",
    nome: "Llama 3.3 70B Instruct",
    autor: "Meta",
    lancamento: "Dezembro de 2024",
    parametros: "70 B (denso)",
    licenca: "Licença da Comunidade Llama 3.3",
    contexto: "128 mil tokens",
    categorias: ["geral", "raciocinio", "multilingue"],
    memoriaEstimadaGb: 43,
    quantizacao: "Q4_K_M (GGUF)",
    comando: "ollama run llama3.3:70b",
    resumo:
      "O assistente “principal” da geração Llama 3: entrega qualidade próxima do modelo de 405 B com um custo muito menor, e é um dos pontos de partida mais consolidados para uso local.",
    destaques: [
      "Suporte oficial a oito idiomas, incluindo português brasileiro",
      "Chamada de ferramentas e saída estruturada em JSON",
      "Contexto de 128 mil tokens",
      "Uma das bases mais usadas em ajustes finos pela comunidade",
    ],
    notasExecucao: [
      "Cerca de 43 GB em Q4_K_M: prefira várias GPUs ou uma máquina com muita RAM",
      "Quantizações menores (Q2/Q3) reduzem a memória, com perda de qualidade",
      "O Ollama roda a versão instruct por padrão",
    ],
    fonte: "https://huggingface.co/meta-llama/Llama-3.3-70B-Instruct",
    revisadoEm: "2025-12-01",
  },
  {
    slug: "llama-3-1-8b",
    nome: "Llama 3.1 8B Instruct",
    autor: "Meta",
    lancamento: "Julho de 2024",
    parametros: "8 B (denso)",
    licenca: "Licença da Comunidade Llama 3.1",
    contexto: "128 mil tokens",
    categorias: ["geral", "compacto", "multilingue"],
    memoriaEstimadaGb: 4.9,
    quantizacao: "Q4_K_M (GGUF)",
    comando: "ollama run llama3.1:8b",
    resumo:
      "Compacto e maduro: roda em notebooks e desktops modestos e continua sendo uma referência de qualidade para o tamanho.",
    destaques: [
      "Contexto de 128 mil tokens",
      "Oito idiomas oficiais, incluindo português",
      "Ecosistema enorme de derivados e ajustes finos",
      "Bom equilíbrio entre velocidade e qualidade até em CPU",
    ],
    notasExecucao: [
      "Cerca de 5 GB em Q4_K_M",
      "Não aceita imagens: para visão, veja as variantes da comunidade",
    ],
    fonte: "https://huggingface.co/meta-llama/Llama-3.1-8B-Instruct",
    revisadoEm: "2025-12-01",
  },
  {
    slug: "llama-4-scout",
    nome: "Llama 4 Scout 17B-16E",
    autor: "Meta",
    lancamento: "Abril de 2025",
    parametros: "109 B totais · 17 B ativos (MoE, 16 especialistas)",
    licenca: "Licença da Comunidade Llama 4",
    contexto: "Até 10 milhões de tokens (anunciado)",
    categorias: ["geral", "visao", "multilingue", "contexto-longo"],
    memoriaEstimadaGb: 67,
    quantizacao: "Q4_K_M (GGUF)",
    comando: "ollama run llama4:scout",
    resumo:
      "Arquitetura de mistura de especialistas com ativação leve e janela anunciada de até 10 milhões de tokens; aceita imagens e texto.",
    destaques: [
      "Janela de contexto anunciada de até 10 milhões de tokens",
      "Multimodal: entende imagens e texto",
      "MoE mantém a inferência relativamente rápida para o tamanho total",
      "Licença com cláusulas próprias — leia antes de usar em produto",
    ],
    notasExecucao: [
      "Cerca de 67 GB em Q4_K_M: exige estação de trabalho ou servidor",
      "A janela efetiva depende do runtime — verifique o que o Ollama oferece",
      "A licença Llama 4 traz requisitos de atribuição e limites de uso",
    ],
    fonte: "https://huggingface.co/meta-llama/Llama-4-Scout-17B-16E-Instruct",
    revisadoEm: "2025-12-01",
  },
  {
    slug: "qwen3-32b",
    nome: "Qwen3 32B",
    autor: "Equipe Qwen (Alibaba)",
    lancamento: "Abril de 2025",
    parametros: "32 B (denso)",
    licenca: "Apache 2.0",
    licencaUrl: "https://www.apache.org/licenses/LICENSE-2.0",
    contexto: "32 mil (131 mil com YaRN)",
    categorias: ["geral", "raciocinio", "codigo", "multilingue"],
    memoriaEstimadaGb: 20,
    quantizacao: "Q4_K_M (GGUF)",
    comando: "ollama run qwen3:32b",
    resumo:
      "Geração híbrida do Qwen: alterna entre “pensar” (raciocínio explícito) e responder direto, com desempenho forte em código e em vários idiomas.",
    destaques: [
      "Dois modos em um modelo: raciocínio extenso ou resposta direta",
      "Licença Apache 2.0, permissiva para uso comercial",
      "Chamada de ferramentas e saída estruturada",
      "119 idiomas suportados segundo os autores",
    ],
    notasExecucao: [
      "Contexto nativo de 32 mil tokens; a expansão com YaRN depende do runtime",
      "Cerca de 20 GB em Q4_K_M",
      "O modo de raciocínio pode ser alternado com tags como /think e /no_think",
    ],
    fonte: "https://huggingface.co/Qwen/Qwen3-32B",
    revisadoEm: "2025-12-01",
  },
  {
    slug: "qwen3-8b",
    nome: "Qwen3 8B",
    autor: "Equipe Qwen (Alibaba)",
    lancamento: "Abril de 2025",
    parametros: "8 B (denso)",
    licenca: "Apache 2.0",
    licencaUrl: "https://www.apache.org/licenses/LICENSE-2.0",
    contexto: "32 mil (131 mil com YaRN)",
    categorias: ["geral", "compacto", "codigo", "multilingue"],
    memoriaEstimadaGb: 5.2,
    quantizacao: "Q4_K_M (GGUF)",
    comando: "ollama run qwen3:8b",
    resumo:
      "A versão compacta do Qwen3 mantém o modo híbrido de raciocínio e é um dos melhores pontos de partida em hardware de consumo.",
    destaques: [
      "Raciocínio explícito opcional em um modelo de 8 B",
      "Licença Apache 2.0",
      "Cerca de 5 GB em Q4_K_M: roda em notebooks",
      "Suporte a ferramentas e a 119 idiomas segundo os autores",
    ],
    notasExecucao: [
      "Contexto nativo de 32 mil tokens; expansão com YaRN depende do runtime",
      "Em PCs sem GPU, espere respostas mais lentas com o modo de raciocínio ligado",
    ],
    fonte: "https://huggingface.co/Qwen/Qwen3-8B",
    revisadoEm: "2025-12-01",
  },
  {
    slug: "qwen2-5-coder-32b",
    nome: "Qwen2.5-Coder 32B",
    autor: "Equipe Qwen (Alibaba)",
    lancamento: "Novembro de 2024",
    parametros: "32 B (denso)",
    licenca: "Apache 2.0",
    licencaUrl: "https://www.apache.org/licenses/LICENSE-2.0",
    contexto: "32 mil (128 mil com YaRN)",
    categorias: ["codigo"],
    memoriaEstimadaGb: 20,
    quantizacao: "Q4_K_M (GGUF)",
    comando: "ollama run qwen2.5-coder:32b",
    resumo:
      "Especialista em programação da família Qwen2.5: geração, preenchimento, correção e explicação de código em dezenas de linguagens.",
    destaques: [
      "Um dos melhores modelos abertos dedicados a código da sua geração",
      "Suporte a preenchimento de código (FIM), útil em editores",
      "Licença Apache 2.0",
      "Base comum para assistentes de código locais",
    ],
    notasExecucao: [
      "Cerca de 20 GB em Q4_K_M",
      "Para preenchimento automático em editores, considere também as versões 7B e 14B",
    ],
    fonte: "https://huggingface.co/Qwen/Qwen2.5-Coder-32B-Instruct",
    revisadoEm: "2025-12-01",
  },
  {
    slug: "deepseek-r1-0528",
    nome: "DeepSeek-R1 0528",
    autor: "DeepSeek",
    lancamento: "Maio de 2025 (original: janeiro de 2025)",
    parametros: "671 B totais · 37 B ativos (MoE)",
    licenca: "MIT",
    licencaUrl: "https://opensource.org/license/mit",
    contexto: "128 mil tokens",
    categorias: ["raciocinio", "codigo", "contexto-longo"],
    memoriaEstimadaGb: 404,
    quantizacao: "Q4_K_M (GGUF)",
    comando: "ollama run deepseek-r1:671b",
    resumo:
      "Modelo de raciocínio treinado com aprendizado por reforço: mostra a cadeia de pensamento antes da resposta e é referência em matemática e lógica.",
    destaques: [
      "Cadeia de raciocínio visível antes da resposta final",
      "Licença MIT — uma das mais permissivas entre modelos grandes",
      "Contexto de 128 mil tokens",
      "Distilados compactos disponíveis com base em Qwen e Llama",
    ],
    notasExecucao: [
      "A versão completa ocupa cerca de 404 GB — inviável sem servidor dedicado",
      "Para PCs comuns, o Ollama oferece distilados como deepseek-r1:32b (~19 GB) e deepseek-r1:8b (~4,9 GB)",
      "O modo de raciocínio gera respostas longas: ajuste o orçamento de tokens no seu runtime",
    ],
    fonte: "https://huggingface.co/deepseek-ai/DeepSeek-R1-0528",
    revisadoEm: "2025-12-01",
  },
  {
    slug: "deepseek-v3-1",
    nome: "DeepSeek-V3.1",
    autor: "DeepSeek",
    lancamento: "Agosto de 2025",
    parametros: "671 B totais · 37 B ativos (MoE)",
    licenca: "MIT",
    licencaUrl: "https://opensource.org/license/mit",
    contexto: "128 mil tokens",
    categorias: ["geral", "raciocinio", "codigo", "contexto-longo"],
    memoriaEstimadaGb: 404,
    quantizacao: "Q4_K_M (GGUF)",
    comando: "ollama run deepseek-v3.1:671b",
    resumo:
      "Modelo principal da DeepSeek com modo híbrido: alterna entre resposta direta e raciocínio extenso, com chamada de ferramentas reforçada para agentes.",
    destaques: [
      "Modo híbrido: pensar ou responder direto, no mesmo modelo",
      "Licença MIT",
      "Contexto de 128 mil tokens",
      "Foco em tarefas de agente: código e busca com ferramentas",
    ],
    notasExecucao: [
      "Cerca de 404 GB em Q4_K_M — só faz sentido em servidor dedicado",
      "Alternativa mais leve: os distilados do DeepSeek-R1 no Ollama",
    ],
    fonte: "https://huggingface.co/deepseek-ai/DeepSeek-V3.1",
    revisadoEm: "2025-12-01",
  },
  {
    slug: "gemma-3-12b",
    nome: "Gemma 3 12B IT",
    autor: "Google DeepMind",
    lancamento: "Março de 2025",
    parametros: "12 B (denso)",
    licenca: "Termos de uso do Gemma",
    licencaUrl: "https://ai.google.dev/gemma/terms",
    contexto: "128 mil tokens",
    categorias: ["geral", "compacto", "visao", "multilingue"],
    memoriaEstimadaGb: 8.1,
    quantizacao: "Q4_K_M (GGUF)",
    comando: "ollama run gemma3:12b",
    resumo:
      "Família aberta do Google com entrada de imagens e mais de 140 idiomas segundo os autores; equilíbrio muito bom para PC de consumo.",
    destaques: [
      "Entende imagens e texto",
      "Contexto de 128 mil tokens",
      "Mais de 140 idiomas segundo a documentação oficial",
      "Cerca de 8 GB em Q4_K_M: roda em GPU de 12 GB ou em CPU com paciência",
    ],
    notasExecucao: [
      "A licença do Gemma tem políticas de uso próprias — leia os termos",
      "A variante 27B (~17 GB em Q4) traz mais qualidade, se couber na sua máquina",
    ],
    fonte: "https://huggingface.co/google/gemma-3-12b-it",
    revisadoEm: "2025-12-01",
  },
  {
    slug: "gemma-3-27b",
    nome: "Gemma 3 27B IT",
    autor: "Google DeepMind",
    lancamento: "Março de 2025",
    parametros: "27 B (denso)",
    licenca: "Termos de uso do Gemma",
    licencaUrl: "https://ai.google.dev/gemma/terms",
    contexto: "128 mil tokens",
    categorias: ["geral", "visao", "multilingue"],
    memoriaEstimadaGb: 17,
    quantizacao: "Q4_K_M (GGUF)",
    comando: "ollama run gemma3:27b",
    resumo:
      "O topo da família Gemma 3: qualidade próxima de modelos muito maiores, com visão e amplo suporte a idiomas.",
    destaques: [
      "Multimodal: imagens e texto",
      "Contexto de 128 mil tokens",
      "Desempenho sólido em benchmarks gerais para 27 B",
      "Licença própria do Gemma, com políticas de uso específicas",
    ],
    notasExecucao: [
      "Cerca de 17 GB em Q4_K_M: cabe em GPU de 24 GB",
      "Em CPU, espere lentidão; prefira as variantes 12B ou 4B para hardware modesto",
    ],
    fonte: "https://huggingface.co/google/gemma-3-27b-it",
    revisadoEm: "2025-12-01",
  },
  {
    slug: "phi-4",
    nome: "Phi-4 14B",
    autor: "Microsoft",
    lancamento: "Dezembro de 2024",
    parametros: "14 B (denso)",
    licenca: "MIT",
    licencaUrl: "https://opensource.org/license/mit",
    contexto: "16 mil tokens",
    categorias: ["geral", "raciocinio", "compacto"],
    memoriaEstimadaGb: 9.1,
    quantizacao: "Q4_K_M (GGUF)",
    comando: "ollama run phi4:14b",
    resumo:
      "Treinado com dados sintéticos curados: excelente custo-benefício em matemática e raciocínio estruturado para o tamanho.",
    destaques: [
      "Licença MIT",
      "Desempenho forte em raciocínio e matemática para 14 B",
      "Cerca de 9 GB em Q4_K_M",
      "Roda em hardware modesto",
    ],
    notasExecucao: [
      "Contexto menor que o da concorrência: 16 mil tokens — divida documentos longos",
      "Não aceita imagens",
    ],
    fonte: "https://huggingface.co/microsoft/phi-4",
    revisadoEm: "2025-12-01",
  },
  {
    slug: "mistral-small-3-2",
    nome: "Mistral Small 3.2 24B",
    autor: "Mistral AI",
    lancamento: "Junho de 2025",
    parametros: "24 B (denso)",
    licenca: "Apache 2.0",
    licencaUrl: "https://www.apache.org/licenses/LICENSE-2.0",
    contexto: "128 mil tokens",
    categorias: ["geral", "visao", "multilingue"],
    memoriaEstimadaGb: 15,
    quantizacao: "Q4_K_M (GGUF)",
    comando: "ollama run mistral-small3.2:24b",
    resumo:
      "Atualização da família Small com visão, chamada de ferramentas e instruções mais estáveis — com licença comercial permissiva.",
    destaques: [
      "Licença Apache 2.0",
      "Entende imagens e texto",
      "Contexto de 128 mil tokens",
      "Melhor seguimento de instruções que a 3.1, segundo os autores",
    ],
    notasExecucao: [
      "Cerca de 15 GB em Q4_K_M: cabe em GPU de 16–24 GB",
      "Confirme no repositório oficial a origem do arquivo antes de baixar",
    ],
    fonte:
      "https://huggingface.co/mistralai/Mistral-Small-3.2-24B-Instruct-2506",
    revisadoEm: "2025-12-01",
  },
  {
    slug: "gpt-oss-20b",
    nome: "gpt-oss 20B",
    autor: "OpenAI",
    lancamento: "Agosto de 2025",
    parametros: "21 B totais · 3,6 B ativos (MoE)",
    licenca: "Apache 2.0 (com política de uso da OpenAI)",
    licencaUrl: "https://www.apache.org/licenses/LICENSE-2.0",
    contexto: "131 mil tokens",
    categorias: ["geral", "raciocinio", "codigo", "compacto"],
    memoriaEstimadaGb: 14,
    quantizacao: "MXFP4 (quantização nativa)",
    comando: "ollama run gpt-oss:20b",
    resumo:
      "Primeira família aberta da OpenAI desde o GPT-2: raciocínio com esforço ajustável e chamada de ferramentas, cabendo em 16 GB de memória.",
    destaques: [
      "Raciocínio com nível de esforço ajustável (low, medium, high)",
      "Chamada de ferramentas nativa e saída estruturada",
      "Quantização MXFP4 nativa: cerca de 14 GB",
      "Licença Apache 2.0, com política de uso da OpenAI",
    ],
    notasExecucao: [
      "Contexto de 131 mil tokens",
      "Verifique a política de uso da OpenAI para aplicações sensíveis",
      "O modelo emite cadeia de raciocínio em canal separado — nem todo runtime a exibe",
    ],
    fonte: "https://huggingface.co/openai/gpt-oss-20b",
    revisadoEm: "2025-12-01",
  },
  {
    slug: "gpt-oss-120b",
    nome: "gpt-oss 120B",
    autor: "OpenAI",
    lancamento: "Agosto de 2025",
    parametros: "117 B totais · 5,1 B ativos (MoE)",
    licenca: "Apache 2.0 (com política de uso da OpenAI)",
    licencaUrl: "https://www.apache.org/licenses/LICENSE-2.0",
    contexto: "131 mil tokens",
    categorias: ["geral", "raciocinio", "codigo"],
    memoriaEstimadaGb: 63,
    quantizacao: "MXFP4 (quantização nativa)",
    comando: "ollama run gpt-oss:120b",
    resumo:
      "A versão maior da família aberta da OpenAI: aproxima-se de modelos de ponta em raciocínio e ferramentas, com ativação leve por ser MoE.",
    destaques: [
      "Raciocínio com esforço ajustável",
      "Chamada de ferramentas nativa e saída estruturada",
      "Licença Apache 2.0, com política de uso da OpenAI",
      "Contexto de 131 mil tokens",
    ],
    notasExecucao: [
      "Cerca de 63 GB: exige GPU dedicada de alto porte ou CPU com muita RAM",
      "O modelo emite cadeia de raciocínio em canal separado — nem todo runtime a exibe",
    ],
    fonte: "https://huggingface.co/openai/gpt-oss-120b",
    revisadoEm: "2025-12-01",
  },
  {
    slug: "dolphin-3-0",
    nome: "Dolphin 3.0 (Llama 3.1 8B)",
    autor: "Eric Hartford, cognitivecomputations",
    lancamento: "Novembro de 2024",
    parametros: "8 B (denso)",
    licenca: "Licença da Comunidade Llama 3.1",
    contexto: "128 mil tokens",
    categorias: ["menos-recusas", "geral", "compacto"],
    memoriaEstimadaGb: 4.9,
    quantizacao: "Q4_K_M (GGUF)",
    comando: "ollama run dolphin3",
    resumo:
      "Ajuste da comunidade descrito pelo autor como menos propenso a recusas e mais obediente a instruções; exige cuidado redobrado de quem usa.",
    destaques: [
      "Autor descreve o modelo como voltado a seguir instruções com poucas recusas",
      "Base consolidada (Llama 3.1 8B) e comando pronto no Ollama",
      "Útil em automações em que recusas atrapalham fluxos legítimos",
    ],
    notasExecucao: [
      "Relato dos autores: não substitui avaliação independente",
      "A licença da base (Llama 3.1) segue valendo — leia os termos",
      "Uso responsável: leis, direitos autorais e limites éticos continuam aplicando",
    ],
    fonte:
      "https://huggingface.co/cognitivecomputations/dolphin3.0-Llama3.1-8B",
    revisadoEm: "2025-12-01",
  },
  {
    slug: "hermes-3-8b",
    nome: "Hermes 3 (Llama 3.1 8B)",
    autor: "Nous Research",
    lancamento: "Agosto de 2024",
    parametros: "8 B (denso)",
    licenca: "Licença da Comunidade Llama 3.1",
    contexto: "128 mil tokens",
    categorias: ["menos-recusas", "geral"],
    memoriaEstimadaGb: 4.9,
    quantizacao: "Q4_K_M (GGUF)",
    comando: "ollama run hermes3:8b",
    resumo:
      "Ajuste da Nous Research descrito como neutro e direcionável: menos recusas em temas sensíveis, bom suporte a agentes e a modo de raciocínio.",
    destaques: [
      "Autor descreve foco em neutralidade e forte aderência ao prompt de sistema",
      "Modo de raciocínio com tags <think></think>",
      "Formato de agente e chamada de ferramentas segundo a ficha oficial",
      "Base Llama 3.1 8B",
    ],
    notasExecucao: [
      "Relato dos autores — não é teste independente",
      "O comportamento se ajusta bem pelo prompt de sistema",
    ],
    fonte: "https://huggingface.co/NousResearch/Hermes-3-Llama-3.1-8B",
    revisadoEm: "2025-12-01",
  },
  {
    slug: "qwen3-8b-abliterated",
    nome: "Qwen3 8B Abliterated (v2)",
    autor: "huihui-ai",
    lancamento: "Junho de 2025",
    parametros: "8 B (denso)",
    licenca: "Apache 2.0",
    licencaUrl: "https://www.apache.org/licenses/LICENSE-2.0",
    contexto: "32 mil (131 mil com YaRN)",
    categorias: ["menos-recusas", "compacto", "multilingue"],
    memoriaEstimadaGb: 5.2,
    quantizacao: "Q4_K_M (GGUF)",
    comando: "ollama run huihui_ai/qwen3-abliterated:8b-v2",
    resumo:
      "Versão da comunidade que aplica a técnica de “abliteração” sobre o Qwen3 8B para remover o comportamento de recusa, conforme descrito pelo autor.",
    destaques: [
      "Autor descreve remoção do treinamento de recusa por abliteração",
      "Mantém as capacidades da base Qwen3: multilíngue e ferramentas",
      "Licença Apache 2.0 herdada da base",
      "Alternância de raciocínio com /set think e /set nothink no Ollama",
    ],
    notasExecucao: [
      "Técnica e resultado descritos pelo autor: avalie antes de depender do modelo",
      "O próprio autor avisa sobre risco de conteúdo sensível e recomenda uso experimental",
      "Se a tag mudar, procure “abliterated” no ollama.com ou use um GGUF de hf.co",
    ],
    fonte: "https://huggingface.co/huihui-ai/Huihui-Qwen3-8B-abliterated-v2",
    revisadoEm: "2025-12-01",
  },
  {
    slug: "gemma-4-31b-heretic",
    nome: "Gemma 4 31B IT Heretic",
    autor: "coder3101 (base Google DeepMind)",
    lancamento: "Abril de 2026",
    parametros: "31 B (denso)",
    licenca: "Apache 2.0 (o card aponta para os termos da licença Gemma 4)",
    contexto: "256 mil tokens",
    categorias: ["menos-recusas", "visao", "raciocinio"],
    memoriaEstimadaGb: 21,
    quantizacao: "Q4_K_M (GGUF)",
    comando: "ollama run hf.co/mradermacher/gemma-4-31B-it-heretic-GGUF:Q4_K_M",
    resumo:
      "Decensuração da Gemma 4 31B com a técnica Heretic v1.2.0 e abliteração de rank arbitrário (ARA): o card mede 15 recusas em 100 prompts contra 99 do original, preservando visão e raciocínio da base.",
    destaques: [
      "Método Heretic + ARA com preservação de norma, parâmetros publicados no card",
      "UGI Leaderboard (out/2026): IQ 65,7 e 10 respostas em 10",
      "Base multimodal da Gemma 4: imagens, vídeo e janela de 256 mil tokens",
      "GGUF pronto do mradermacher para o Ollama",
    ],
    notasExecucao: [
      "Cerca de 21 GB em Q4_K_M: GPU de 24 GB ou muita RAM",
      "É relato da técnica pelo autor — teste antes de depender do modelo",
      "Remover recusas não remove sua responsabilidade sobre o uso",
    ],
    fonte: "https://huggingface.co/coder3101/gemma-4-31B-it-heretic",
    revisadoEm: "2026-12-02",
  },
  {
    slug: "glm-4-6-derestricted",
    nome: "GLM-4.6 Derestricted v3",
    autor: "Arli AI (base Zhipu/zai-org)",
    lancamento: "Dezembro de 2025",
    parametros: "355 B totais · 32 B ativos (MoE)",
    licenca: "MIT",
    licencaUrl: "https://opensource.org/license/mit",
    contexto: "200 mil tokens",
    categorias: ["menos-recusas", "raciocinio", "contexto-longo"],
    memoriaEstimadaGb: 210,
    quantizacao: "Q4_K_M (GGUF)",
    comando:
      "ollama run hf.co/mradermacher/GLM-4.6-Derestricted-v3-GGUF:Q4_K_M",
    resumo:
      "Derestricção da GLM-4.6 com abliteration biprojected que preserva a norma dos pesos: remove recusas sem “achatar” o modelo, e lidera o recorte do UGI Leaderboard em IQ (69,8).",
    destaques: [
      "Maior Uncensored IQ do recorte UGI (69,8) com 8,8 respostas em 10",
      "Abliteration biprojected norm-preserving descrita pelo autor",
      "Base GLM-4.6: 200 mil tokens de contexto e forte raciocínio",
      "Licença MIT",
    ],
    notasExecucao: [
      "Cerca de 210 GB em Q4_K_M: só em servidor com várias GPUs",
      "Relato dos autores — não é avaliação independente",
      "Alternativas menores: os modelos oficiais do GLM no Ollama",
    ],
    fonte: "https://huggingface.co/ArliAI/GLM-4.6-Derestricted-v3",
    revisadoEm: "2026-12-02",
  },
  {
    slug: "inkling-2-mini",
    nome: "Inkling 2 Mini",
    autor: "Thinking Machines Lab",
    lancamento: "Novembro de 2026",
    parametros: "26,4 B totais · 3,4 B ativos (MoE em loop)",
    licenca: "Apache 2.0",
    licencaUrl: "https://www.apache.org/licenses/LICENSE-2.0",
    contexto: "Até 1 milhão de tokens (anunciado)",
    categorias: ["geral", "visao", "contexto-longo"],
    memoriaEstimadaGb: 19,
    quantizacao: "Q4 (GGUF)",
    comando: "ollama run inkling-2-mini",
    resumo:
      "Multimodal compacto da Thinking Machines Lab com camadas em loop (5,4 B efetivos por token) e janela de até 1 milhão de tokens; um dos mais baixos do ranking de tendência do Hugging Face.",
    destaques: [
      "Janela de contexto de até 1 milhão de tokens",
      "Texto e imagem com pesos abertos sob Apache 2.0",
      "Checkpoint nativo de ~20 GB roda em Macs com 32 GB",
      "Mais de 5 milhões de downloads do GGUF da Unsloth",
    ],
    notasExecucao: [
      "Cerca de 19 GB na tag padrão do Ollama",
      "Cada passo extra pelas camadas em loop acrescenta compute por token",
      "O card recomenda supervisão humana em usos críticos",
    ],
    fonte: "https://huggingface.co/thinkingmachines/Inkling-2-Mini",
    revisadoEm: "2026-12-02",
  },
  {
    slug: "bonsai-2-5-27b",
    nome: "Ternary Bonsai 2.5 27B",
    autor: "Prism ML (base Qwen3.8-27B)",
    lancamento: "Novembro de 2026",
    parametros: "27 B (denso, pesos ternários de 1,76 bit)",
    licenca: "Apache 2.0",
    licencaUrl: "https://www.apache.org/licenses/LICENSE-2.0",
    contexto: "262 mil tokens",
    categorias: ["codigo", "compacto", "raciocinio"],
    memoriaEstimadaGb: 6,
    quantizacao: "Ternário 1,76 bits (GGUF)",
    comando: "ollama run bonsai-2",
    resumo:
      "Pesos ternários (−1, 0, +1) reduzem a 27 B a 5,93 GB — cerca de 9× menor que FP16 — mantendo, segundo o autor, chamada de ferramentas no nível do modelo full-precision e 90% do coding agêntico.",
    destaques: [
      "5,93 GB para 27 B: o mais forte agêntico abaixo de 10 GB, segundo o autor",
      "Chamada de ferramentas: 77,2 vs 77,7 do FP16 em cinco benchmarks",
      "Janela de 262 mil tokens herdada do Qwen3.8-27B",
      "Variantes com multi-token prediction (MTP) aceleram o decode",
    ],
    notasExecucao: [
      "Cerca de 6 GB: cabe em praticamente qualquer GPU moderna",
      "Requer build do llama.cpp/Ollama com suporte aos arquivos ternários",
      "Números do próprio autor (whitepaper e README) — confira antes de adotar",
    ],
    fonte: "https://huggingface.co/prism-ml/Ternary-Bonsai-2.5-27B-GGUF",
    revisadoEm: "2026-12-02",
  },
  {
    slug: "qwen3-coder-30b",
    nome: "Qwen3-Coder 30B A3B",
    autor: "Equipe Qwen (Alibaba)",
    lancamento: "Julho de 2025",
    parametros: "30 B totais · 3 B ativos (MoE)",
    licenca: "Apache 2.0",
    licencaUrl: "https://www.apache.org/licenses/LICENSE-2.0",
    contexto: "256 mil tokens",
    categorias: ["codigo", "geral", "contexto-longo"],
    memoriaEstimadaGb: 19,
    quantizacao: "Q4_K_M (GGUF)",
    comando: "ollama run qwen3-coder:30b",
    resumo:
      "Especialista em código da família Qwen3 com mistura de especialistas: 30 B totais ativando apenas 3 B por token, janela de 256 mil e ferramentas nativas para agentes de programação.",
    destaques: [
      "MoE com apenas 3 B ativos: respostas rápidas para o tamanho",
      "Janela de 256 mil tokens, útil para repositórios inteiros",
      "Licença Apache 2.0",
      "Chamada de ferramentas e saída estruturada para agentes",
    ],
    notasExecucao: [
      "Cerca de 19 GB em Q4_K_M: cabe em GPU de 24 GB",
      "Há também o qwen3-coder:30b com extensão de contexto (0.25M–1M) — confira as tags",
      "Não aceita imagens",
    ],
    fonte: "https://huggingface.co/Qwen/Qwen3-Coder-30B-A3B-Instruct",
    revisadoEm: "2026-12-02",
  },
  {
    slug: "gemma3n-e4b",
    nome: "Gemma 3n E4B",
    autor: "Google DeepMind",
    lancamento: "Junho de 2025",
    parametros: "4 B efetivos (E4B, arquitetura MatFormer)",
    licenca: "Termos de uso do Gemma",
    licencaUrl: "https://ai.google.dev/gemma/terms",
    contexto: "32 mil tokens",
    categorias: ["compacto", "visao", "geral"],
    memoriaEstimadaGb: 8,
    quantizacao: "Q4_K_M (GGUF)",
    comando: "ollama run gemma3n:e4b",
    resumo:
      "Modelo do Google pensado para dispositivos móveis e notebooks: efetivamente 4 B, aceita texto, imagem e áudio, e roda com folga em GPUs de consumo.",
    destaques: [
      "Texto, imagem e áudio no mesmo modelo",
      "Camada MatFormer permite rodar versões menores do mesmo checkpoint",
      "Cerca de 8 GB na tag e4b do Ollama",
      "Multilíngue com mais de 140 idiomas segundo o Google",
    ],
    notasExecucao: [
      "No Hugging Face o download exige aceitar os termos do Gemma; o Ollama já serve a tag",
      "Contexto de 32 mil tokens: divida documentos longos",
      "A licença do Gemma tem políticas de uso próprias",
    ],
    fonte: "https://ai.google.dev/gemma/docs/gemma-3n",
    revisadoEm: "2026-12-02",
  },
  {
    slug: "llama-3-2-3b",
    nome: "Llama 3.2 3B Instruct",
    autor: "Meta",
    lancamento: "Setembro de 2024",
    parametros: "3 B (denso)",
    licenca: "Licença da Comunidade Llama 3.2",
    contexto: "128 mil tokens",
    categorias: ["compacto", "geral"],
    memoriaEstimadaGb: 2,
    quantizacao: "Q4_K_M (GGUF)",
    comando: "ollama run llama3.2:3b",
    resumo:
      "Um dos modelos de instrução menores com contexto de 128 mil tokens: cerca de 2 GB em Q4, ideal para experimentar assistentes locais em qualquer notebook.",
    destaques: [
      "Contexto de 128 mil tokens em apenas 3 B",
      "Cerca de 2 GB em Q4_K_M: roda em CPU com boa fluidez",
      "Família Llama com a mesma filosofia de licença das versões maiores",
      "Base comum para ajustes finos compactos da comunidade",
    ],
    notasExecucao: [
      "Não aceita imagens",
      "Qualidade visivelmente abaixo das 8B+ para tarefas difíceis",
      "Ótimo para autocompletar e protótipos offline",
    ],
    fonte: "https://huggingface.co/meta-llama/Llama-3.2-3B-Instruct",
    revisadoEm: "2026-12-02",
  },
  {
    slug: "qwen2-5-vl-7b",
    nome: "Qwen2.5-VL 7B Instruct",
    autor: "Equipe Qwen (Alibaba)",
    lancamento: "Fevereiro de 2025",
    parametros: "7 B (denso)",
    licenca: "Apache 2.0",
    licencaUrl: "https://www.apache.org/licenses/LICENSE-2.0",
    contexto: "128 mil tokens",
    categorias: ["visao", "codigo"],
    memoriaEstimadaGb: 6.6,
    quantizacao: "Q4_K_M (GGUF)",
    comando: "ollama run qwen2.5vl:7b",
    resumo:
      "Visão de baixo custo da geração Qwen2.5: entende imagens, documentos e screenshots com boa precisão — escolha comum para ler telas e diagramas localmente.",
    destaques: [
      "Forte em documentos, screenshots e localização de elementos na imagem",
      "Licença Apache 2.0",
      "Cerca de 6,6 GB em Q4_K_M",
      "Contexto de 128 mil tokens",
    ],
    notasExecucao: [
      "Para vídeo, prefira variantes maiores da família VL",
      "A precisão em leitura de texto pequeno cai em imagens muito reduzidas",
    ],
    fonte: "https://huggingface.co/Qwen/Qwen2.5-VL-7B-Instruct",
    revisadoEm: "2026-12-02",
  },
  {
    slug: "devstral-small",
    nome: "Devstral Small 1.0",
    autor: "Mistral AI e All Hands AI",
    lancamento: "Maio de 2025",
    parametros: "24 B (denso)",
    licenca: "Apache 2.0",
    licencaUrl: "https://www.apache.org/licenses/LICENSE-2.0",
    contexto: "128 mil tokens",
    categorias: ["codigo"],
    memoriaEstimadaGb: 15,
    quantizacao: "Q4_K_M (GGUF)",
    comando: "ollama run devstral",
    resumo:
      "Agente de engenharia de software construído em parceria Mistral + All Hands AI: explora repositórios, edita vários arquivos e foi o primeiro modelo aberto a liderar o SWE-bench, segundo os autores.",
    destaques: [
      "Focado em agentes de código: navegar, editar e executar em repositórios",
      "Apache 2.0 e janela de 128 mil tokens",
      "Só texto: o codificador de visão da base foi removido",
      "24 idiomas no card, incluindo português",
    ],
    notasExecucao: [
      "Cerca de 15 GB em Q4_K_M: cabe em GPU de 16–24 GB",
      "Base Mistral-Small-3.1 — confira as tags do Ollama (devstral, devstral-small-2)",
      "Para uso em agentes, combine com ferramentas de execução isolada",
    ],
    fonte: "https://huggingface.co/mistralai/Devstral-Small-2505",
    revisadoEm: "2026-12-02",
  },
  {
    slug: "command-r7b",
    nome: "Command R7B",
    autor: "Cohere",
    lancamento: "Novembro de 2024",
    parametros: "7 B (denso)",
    licenca: "CC-BY-NC 4.0 (uso não comercial)",
    licencaUrl: "https://creativecommons.org/licenses/by-nc/4.0/",
    contexto: "128 mil tokens",
    categorias: ["multilingue", "geral"],
    memoriaEstimadaGb: 5,
    quantizacao: "Q4_K_M (GGUF)",
    comando: "ollama run command-r7b",
    resumo:
      "Modelo de uso geral da Cohere otimizado para RAG e chamada de ferramentas, com oito idiomas oficiais — incluindo português — e licença não comercial.",
    destaques: [
      "Chamada de ferramentas e geração de citações para RAG, segundo a Cohere",
      "Oito idiomas oficiais, com português",
      "128 mil tokens de contexto em 7 B",
      "Cerca de 5 GB em Q4_K_M",
    ],
    notasExecucao: [
      "Licença CC-BY-NC: não vale para uso comercial",
      "Não aceita imagens",
      "A documentação da Cohere é a fonte autoritativa da ficha",
    ],
    fonte: "https://docs.cohere.com/docs/command-r7b",
    revisadoEm: "2026-12-02",
  },
];

export function obterModelo(slug: string): Modelo | undefined {
  return modelos.find((m) => m.slug === slug);
}

export function nomeCategoria(id: CategoriaId): string {
  return categorias.find((c) => c.id === id)?.nome ?? id;
}

export function modelosDaCategoria(id: CategoriaId): Modelo[] {
  return modelos.filter((m) => m.categorias.includes(id));
}

export function totalPorCategoria(id: CategoriaId): number {
  return modelosDaCategoria(id).length;
}

export function modelosRelacionados(modelo: Modelo, limite = 3): Modelo[] {
  return modelos
    .filter((m) => m.slug !== modelo.slug)
    .map((m) => ({
      modelo: m,
      compartilhadas: m.categorias.filter((c) => modelo.categorias.includes(c))
        .length,
    }))
    .sort(
      (a, b) =>
        b.compartilhadas - a.compartilhadas ||
        a.modelo.nome.localeCompare(b.modelo.nome, "pt-BR"),
    )
    .slice(0, limite)
    .map((x) => x.modelo);
}

/** Formata uma data ISO (yyyy-mm-dd) em português, sem dependências externas. */
export function formatarData(iso: string): string {
  const [ano, mes, dia] = iso.split("-").map(Number);
  if (!ano || !mes || !dia) return iso;
  return new Intl.DateTimeFormat("pt-BR", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(ano, mes - 1, dia)));
}
