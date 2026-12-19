# Diagnóstico da prévia compilada

## Falha reproduzida

Com Node 24.22.3, Vite 8.1.7, TanStack Start 1.168.61 e configuração Lovable 2.28.0, o antigo npm run preview chamava vite preview. A requisição falhava com ERR_MODULE_NOT_FOUND para dist/server/server.js. O plugin de prévia do TanStack toma o nome da entrada src/server.ts e tenta importar o arquivo no diretório de saída padrão. A configuração Lovable registra o Nitro apenas no build. Por isso o middleware de prévia do Nitro não assume a requisição.

A compilação Nitro 3.0.260603-beta produz preset cloudflare-module, .output/server/index.mjs, .output/server/wrangler.json e .output/public. A falha de importação antecede a execução dos loaders. Instalar variáveis do Supabase por si só não resolve esse erro.

## Correção local

npm run preview executa scripts/preview.mjs. O lançador usa npm para iniciar Wrangler 4.176.0 dev --local em 127.0.0.1:4219 com os caminhos absolutos do wrangler.json compilado e do .env da raiz. O caminho relativo do ambiente deixou as variáveis ausentes na primeira tentativa. A chamada direta do Wrangler também evita o limite de espera encontrado em nitro preview durante o primeiro download. Nenhum servidor HTTP próprio foi adicionado. preview03d.mjs permanece como ferramenta histórica restrita. Vite, entrada SSR, preset, arquivos gerados e regras de produção foram preservados.

| Ambiente | Função e limite |
|---|---|
| npm run homologacao | Desenvolvimento Vite com recarga. Sem revisão válida para pesquisa |
| npm run build e npm run preview | Worker compilado com arquivos estáticos e ambiente local. Verifica o artefato e o SHA |
| Lovable e produção | Exigem confirmação de branch, bindings, recursos hospedados, políticas de acesso, domínio e infraestrutura. Não foram publicados pela tarefa |

## Pendências institucionais

O Worker gerado no clone local traz o nome renanbinda-leful-accessible-futures. A origem histórica do clone pode influenciar metadados. Não usar esse nome como autorização de destino. Verificar o artefato em clone oficial antes de qualquer decisão sobre infraestrutura.

Início e Contato usam publicContentOptions e dependem de uma leitura real no Supabase. O Worker com bindings presentes retornou 500 nessas páginas. Uma leitura de diagnóstico do conteúdo público retornou 403 e o navegador indicou erro de confiança TLS em recursos externos. Não há evidência suficiente para atribuir o 403 a permissões do banco. Repetir em rede autorizada, validar certificados e configuração do projeto e verificar os loaders antes de alterar código. Sem dados simulados substituindo conteúdo institucional.
