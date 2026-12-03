# Farol de Modelos de IA

Catálogo editorial em português de modelos com pesos disponíveis, incluindo uma categoria para versões que seus autores descrevem como tendo menos recusas. As categorias podem se sobrepor.

## Desenvolvimento

Requer Node.js compatível com o projeto e npm.

```sh
npm install
npm run dev
npm run test
npm run build
```

## Dados e manutenção

O catálogo é um retrato estático, **não é atualizado automaticamente**. Os registros estão em `src/lib/models.ts`. Para atualizar a curadoria:

1. Verifique a ficha original de cada modelo (URL `source`), versão, termos de licença, recursos e instruções de execução.
2. Atualize o registro e a data `reviewedAt` apenas após revisar todos os modelos. Não apresente relatos dos autores como testes independentes.
3. Estime memória apenas como orientação para a quantização informada e verifique o comando e a origem do arquivo. Requisitos variam com software, contexto, hardware e outros fatores.
4. Rode os testes e o build. As páginas `/modelos/<slug>` usam os mesmos dados do catálogo.

Contexto anunciado não garante que um determinado runtime ofereça a mesma janela. Disponibilidade, licenças e versões podem mudar. Revise os dados antes de publicar. APIs de terceiros não são integradas; os exemplos usam Ollama localmente.

## SEO e publicação

Cada ficha tem rota e metadados próprios. O domínio definitivo ainda não foi escolhido; configure URLs canônicas, sitemap, Search Console, políticas legais e imagem de compartilhamento ao publicar, usando o domínio validado. Não há backend, rastreamento de visitantes ou atualização automática neste protótipo.
