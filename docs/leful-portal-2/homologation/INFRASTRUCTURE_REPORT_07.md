# Infraestrutura e observabilidade

## V · Reprodução local

Node 24.22.3. Portas ocupadas por prévias anteriores foram liberadas. Executar npm run homologacao (4173), npm run build e npm run preview (4219). O script scripts/preview.mjs inicia Wrangler 4.176.0 local com .output/server/wrangler.json e .env. O desenvolvimento respondeu 500 na Home. O build Nitro concluiu. O Worker iniciou e serviu rotas que não exigem consulta no SSR.

## R · P0 de disponibilidade no ambiente local

| GET | Worker padrão | Mesmo build com saída controlada |
|---|---|---|
| /, /servicos, /projetos, /academy, /contato | 500 | 200 |
| /academy/cursos/janelas-para-o-futuro e primeira unidade | 500 | 200 |
| /academy/cursos/inexistente | 500 | 404 |
| /auth, /cliente, /jornada-da-experiencia | 200 inicial | 200 inicial |
| /rota-ausente-07 | 404 | 404 |
| PNG do manifesto oficial | 404 | 404 |
| /favicon.png | 200 PNG | 200 PNG |

Em Serviços e Portfólio o cliente HTTP atingiu 45 s. Os logs posteriores do Wrangler registraram 500 em cerca de 52 e 62 s. Um 200 inicial de /cliente apenas carrega a aplicação antes da guarda.

## P · Diagnóstico diferencial

1. Com as mesmas variáveis públicas, resolver o hostname de SUPABASE_URL pelo resolvedor do Node. A resolução funcionou nas duas execuções.
2. Consultar courses com GET público, apenas id e limite 1. Node direto resultou em ECONNREFUSED. Node com --use-env-proxy obteve HTTP 200 JSON. TLS permaneceu ativo. Não há evidência de certificado inválido nessa leitura.
3. Como controle local em 4321, Wrangler em modo local usou os bindings públicos e saída intermediada pelo Node limitada a GET REST na origem autorizada. page_texts, servicos, projetos, academy_itens, courses, course_units e course_lessons responderam 200. Sem gravações, resposta artificial ou troca de credenciais. O reteste da interface após o ajuste de contraste usou a porta 4322.

O acesso direto à rede local é o diferencial demonstrado. A origem exata da falha dentro do workerd não foi isolada. DNS no Node e os bindings públicos funcionais no controle reduzem a probabilidade de uma falha geral de nome ou chave. Não há prova de que o Worker hospedado apresente o mesmo defeito. O intermediário de ensaio não integra o código nem é recomendação de produção.

## B · Homologação de destino e N · operação real

Sem acesso confirmado aos bindings, políticas de saída, logs e métricas do Worker hospedado. Infraestrutura deve validar resolução, TLS, GET público e SSR no ambiente de destino sob configuração equivalente. Se necessário, separar a mudança de rede ou binding, medir respostas antes e depois e restaurar o conjunto anterior se piorar. Não liberar com SSR essencial em 5xx.

src/lib/error-capture.ts, src/server.ts e __root registram falhas de aplicação. Wrangler mostrou status e duração. As funções de conteúdo devolvem mensagens de falha. Não se confirmou monitoramento central, retenção, alertas, destino de logs ou rollback automático. Validar coleta mínima de rota parametrizada, classe do erro, status, tempo e revisão. Não registrar sessão, parâmetros pessoais, corpo, cookies ou URL assinada.
