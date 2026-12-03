/**
 * Comparações editoriais entre pares de modelos do catálogo.
 * Cada entrada aponta para duas fichas reais e traz um veredito curto —
 * orientação prática, não avaliação de banco de dados.
 */
export interface Comparacao {
  slugA: string;
  slugB: string;
  titulo: string;
  /** Veredito editorial em pt-BR */
  veredito: string;
}

export const comparacoes: Comparacao[] = [
  {
    slugA: "qwen3-32b",
    slugB: "llama-3-3-70b",
    titulo: "Qwen3 32B vs Llama 3.3 70B",
    veredito:
      "O Qwen3 32B entrega raciocínio híbrido (pensar ou responder direto) com cerca de metade da memória do Llama 3.3 70B (≈20 GB vs ≈43 GB em Q4) e licença Apache 2.0. O Llama 3.3 compensa se você precisa dos oito idiomas oficiais com português maduro e do ecossistema Meta. Em GPUs de 24 GB, o Qwen3 é a escolha mais prática; em servidores com muita RAM, os dois se comportam bem.",
  },
  {
    slugA: "qwen3-8b",
    slugB: "gpt-oss-20b",
    titulo: "Qwen3 8B vs gpt-oss 20B",
    veredito:
      "Para notebooks e CPUs, o Qwen3 8B (≈5 GB) é imbatível em custo-benefício. Para GPUs de 16–24 GB, o gpt-oss 20B da OpenAI traz raciocínio com nível de esforço ajustável e chamada de ferramentas nativa em ≈14 GB (MXFP4). Resumo: leveza e multilíngue → Qwen3; ferramentas e esforço configurável → gpt-oss.",
  },
  {
    slugA: "deepseek-r1-0528",
    slugB: "gpt-oss-120b",
    titulo: "DeepSeek-R1 vs gpt-oss 120B",
    veredito:
      "Ambos são de raciocínio pesado, mas em escalas diferentes: o R1 completo ocupa ≈404 GB e só faz sentido em servidor dedicado, enquanto o gpt-oss 120B (MoE com 5,1 B ativos) roda em ≈63 GB. O R1 expõe a cadeia de pensamento antes da resposta; o gpt-oss permite escolher o esforço (low/medium/high) e tem ferramentas nativas. Para uso doméstico, os distilados do R1 são o caminho.",
  },
  {
    slugA: "qwen2-5-coder-32b",
    slugB: "devstral-small",
    titulo: "Qwen2.5-Coder 32B vs Devstral Small",
    veredito:
      "Dois caminhos para código local: o Qwen2.5-Coder 32B é generalista em programação (geração, preenchimento FIM, correção) com ≈20 GB; o Devstral Small 24B (≈15 GB) é focado em agentes — explorar repositórios e editar vários arquivos, com 128 mil tokens. Autocompletar e utilitários → Qwen2.5-Coder; agentes de engenharia → Devstral.",
  },
  {
    slugA: "gemma-3-12b",
    slugB: "llama-3-1-8b",
    titulo: "Gemma 3 12B vs Llama 3.1 8B",
    veredito:
      "Compactos para uso geral: o Gemma 3 12B aceita imagens e tem ≈8 GB em Q4; o Llama 3.1 8B é mais leve (≈5 GB), sem visão, mas com oito idiomas oficiais e enorme base de derivados. Se você precisa ler prints ou fotos, Gemma; se é conversa e texto puro em português com a maior comunidade, Llama.",
  },
  {
    slugA: "mistral-small-3-2",
    slugB: "gemma-3-27b",
    titulo: "Mistral Small 3.2 vs Gemma 3 27B",
    veredito:
      "Multimodais grandes para consumo local: o Mistral Small 3.2 (24 B, ≈15 GB, Apache 2.0) tem visão, ferramentas e instruções estáveis; o Gemma 3 27B (≈17 GB) prioriza qualidade bruta e 140+ idiomas, sob licença própria do Google. Licença permissiva e ferramentas → Mistral; máxima qualidade de texto/visão → Gemma.",
  },
];

export function comparacoesDo(slug: string): Comparacao[] {
  return comparacoes.filter((c) => c.slugA === slug || c.slugB === slug);
}
