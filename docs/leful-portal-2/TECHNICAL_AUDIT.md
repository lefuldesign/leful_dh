# Auditoria técnica · main be91368

## Método e arquitetura

Leitura de AGENTS.md, README, roadmap, plano e documentação de rotas e da Jornada, código e migrações. O roteamento por arquivos TanStack Start 1.168.61 e Router 1.170.42 monta páginas React ^19.2.0, adaptador legacy-router e áreas modernas TypeScript ^5.8.3. Query ^5.101.1 alimenta loaders. As server functions usam validação e Supabase JS ^2.120.0. src/server.ts trata falhas SSR. Vite 8.1.7, configuração Lovable 2.28.0 e Nitro 3.0.260603-beta produzem Worker Cloudflare. Supabase fornece autenticação, tabelas e Storage. Drizzle contém sete migrações SQL inspecionadas, nenhuma executada.

O repositório usa bun.lock. O ensaio utilizou as dependências disponíveis no workspace, Node 24.22.3 e npm 11.19.1. Não houve reinstalação limpa nem atualização de lockfile. Manter o gerenciador e versões coerentes no futuro CI. Testar carregamento separado de epubjs, Mammoth, leitores e conversores no navegador, especialmente nas rotas com ssr desativado.

| Verificação não destrutiva | Resultado observado |
|---|---|
| npm test | 13 arquivos e 122 testes aprovados |
| npx tsc --noEmit | Sucesso antes do build |
| npm run build | Sucesso. Saída .output, avisos de configuração e dependências |
| npm run preview com host local na porta 4240 | GET /jornada-da-experiencia retornou 500. ERR_MODULE_NOT_FOUND em dist/server/server.js |
| npm run lint | 2.384 erros e 10 avisos. 2.383 erros com correção automática indicada. Não foi usado --fix |
| Worker compilado local | Jornada e Identidade Visual com 200. Erros nas leituras institucionais. Ver tabela abaixo |
| Git | PRs 2 e 3 na ancestralidade. PR 4 aberto na consulta, fora da base. Alterações propostas só em docs/leful-portal-2 |

## Duas falhas que pedem decisões distintas

1. **Entrada da prévia.** O script da main usa vite preview. O middleware TanStack procura o resultado de src/server.ts em dist/server/server.js. O wrapper Lovable inclui Nitro no build e este grava .output/server/index.mjs. A importação falha antes de executar a rota. Revisar separadamente o [PR 4](https://github.com/lefuldesign/leful_dh/pull/4) e o destino do Worker. Não duplicar a solução nesta auditoria.
2. **Dependência de conteúdo.** Para observar o artefato real, executamos localmente o runtime indicado pelo preset, sem mudar scripts, publicar ou simular o banco. Mesmo com bindings configurados, loaders de conteúdo retornam erro. Inspecionar certificados, conectividade, projeto e disponibilidade do conteúdo em ambiente autorizado. O diagnóstico anterior da 03E já registrou dificuldades de acesso. Não atribuir o problema a uma política específica ou presumir indisponibilidade em produção.

Reprodução após build, em terminal POSIX, apenas em ambiente autorizado com configuração local adequada. A prévia ainda tenta ler conteúdo externo.

```sh
WRANGLER_SEND_METRICS=false npx --yes wrangler@4.176.0 dev --local --ip 127.0.0.1 --port 4242 --config .output/server/wrangler.json --env-file "$PWD/.env"
```

## Cobertura em Chromium

| Resultado final | Casos |
|---|---|
| 500 em sete páginas institucionais | /, /sobre, /manifesto, /contato, /servicos, /projetos, /academy |
| 500 em dois percursos educacionais | /academy/cursos/janelas-para-o-futuro e destino da rota antiga /academy/janelas-para-o-futuro |
| 200 após ir para /auth | 18 endereços privados. Sem verificação interna |
| 200 com mensagem de ausência | /auditoria-pagina-ausente, candidato a soft 404 |
| 200 restantes | 30 aberturas públicas, incluindo a Jornada |

58 navegações de página, sem contar o mesmo endereço por largura. Não se trata de 58 telas funcionais distintas. Não exercitamos envio, compra, matrícula, convite, download privado ou sessão privilegiada. Respostas 500 produziram erros de recuperação React. Não alterar a hidratação antes de repetir com os dados disponíveis. A [auditoria visual](VISUAL_AUDIT.md) distingue estados observados de inspeção estática.

## Qualidade e operação

A falha de lint é anterior ao trabalho. A análise prévia e a saída atual indicam forte concentração em prettier/prettier e um no-control-regex em src/lib/content-validation.ts. Abrir manutenção separada, tratar validação com teste de regressão e depois lotes pequenos por módulo. Não ocultar dívida com configuração permissiva. Medir regressões por arquivo e manter o lint do escopo como critério de cada PR.

A pasta pública compilada ocupou aproximadamente 3,1 MiB. Entre os arquivos JS observados estavam index com 708.028 bytes, Mammoth com 298.732, sanitização com 182.242 e Jornada com 90.547. Valores brutos de arquivos, sem inferir transferência inicial ou Core Web Vitals. Medir LCP, INP e CLS em rotas saudáveis e rede móvel, conferir fontes, imagens acima da dobra e carregamento sob demanda antes de mexer em bundles. Usar relatório de rede sem URLs privadas.

Segurança em revisão defensiva de código. Separar chaves de navegador de credenciais do servidor. Conferir perfis de acesso em [contas](USER_PROFILES_AUDIT.md). Confirmar sanitização de HTML em aulas e slides, gestão de mídias, expiração de links e retenção das mensagens. Contato.jsx grava antes do aviso externo. Verificar no futuro o caminho de sucesso parcial com uma caixa de QA. Nenhuma alteração de autenticação, RLS ou dados.

## Jornada e Lovable

A rota respondeu no Worker e o estado inicial passou na amostra de axe. O erro do preview padrão é reproduzível na mesma rota. Os testes existentes passaram sem mudanças. Não se repetiu nesta tarefa o piloto ou a campanha completa da 03E. Manter [checklist 03D](../jornada-da-experiencia/PILOT_CHECKLIST_03D.md), isolamento de dados, autorização da direção e independência do CADUX.

O editor Lovable privado não foi validado nesta auditoria. O proprietário deve comparar projeto, repositório, branch, SHA, recursos de marca e configuração de homologação com a revisão medida. Só então repetir as sete páginas e o LMS antes de aprovar decisões visuais que dependam dos conteúdos. Não realizar deploy como teste.
