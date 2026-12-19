# Build e prévia · Etapa 01

## Base e execução

A main inicial be91368 ainda usava vite preview. O PR #4 troca esse comando por scripts/preview.mjs. Revisão do script confirmou Wrangler 4.176.0 local em 127.0.0.1:4219, .env resolvido desde a raiz e telemetria desligada. O script verifica o arquivo gerado. Não há novo adaptador nem alteração do comando de publicação nesta etapa.

Na raiz com Node 24.22.3, dependências instaladas e ambiente autorizado, executar `npm run build` e `npm run preview`. A configuração gerada .output/server/wrangler.json aponta para index.mjs, assets em ../public e nodejs_compat. Não apontar para dist/server/server.js. A execução local inicia e responde. O Worker padrão ainda falha ao consultar conteúdo nesta rede. Em contraste, `NODE_USE_ENV_PROXY=1 npm run dev -- --host 127.0.0.1` respondeu com os dados reais nas nove entradas. A variável sozinha no processo do Wrangler não resolveu a saída do workerd.

## Reprodução da verificação compilada com proxy obrigatório

Para isolar a saída HTTP, usei a API de desenvolvimento do mesmo Wrangler com o mesmo artefato Nitro. Só o transporte de leitura para a origem autorizada passa pelo fetch do Node. É um controle de diagnóstico local, não uma configuração da aplicação. Não usar conta de serviço. O exemplo exige as variáveis locais de URL e chave publicável já fornecidas, o proxy autorizado e a cadeia de confiança configurada. Não imprimir nem versionar valores. Em shell POSIX, após o build, a partir da raiz, com a porta 4272 livre, execute em diretório temporário para as dependências do teste.

```sh
QA=$(mktemp -d)
npm install --prefix "$QA" --no-save wrangler@4.176.0
NODE_PATH="$QA/node_modules" WRANGLER_SEND_METRICS=false node --use-env-proxy --env-file=.env <<'JS'
const { unstable_startWorker } = require('wrangler')
const origin = new URL(process.env.SUPABASE_URL).origin
const bindings = Object.fromEntries(['SUPABASE_URL','SUPABASE_PUBLISHABLE_KEY']
  .map(k => [k, { type: 'plain_text', value: process.env[k] }]))
unstable_startWorker({
  config: process.cwd() + '/.output/server/wrangler.json', bindings,
  dev: {
    server: { hostname: '127.0.0.1', port: 4272 }, watch: false, remote: false,
    outboundService: async request => {
      const u = new URL(request.url)
      if (u.origin !== origin || request.method !== 'GET' ||
          !u.pathname.startsWith('/rest/v1/')) throw Error('Fora do escopo')
      const headers = new Headers(request.headers)
      headers.delete('accept-encoding')
      headers.delete('host')
      const r = await fetch(u, { headers, redirect: 'error' })
      console.log(u.pathname, r.status)
      return new Response(await r.arrayBuffer(), {
        status: r.status, headers: { 'content-type': r.headers.get('content-type') }
      })
    }
  }
})
JS
```

O ensaio usa consultas JSON de leitura. Não reproduz cookies, cache de borda, cabeçalhos de contagem, uploads ou respostas de escrita. Para testar indisponibilidade local, retornar temporariamente `new Response(null, {status: 503})` no callback antes do fetch. Retirar a simulação e repetir a navegação. Encerrar com Ctrl+C. O teste não substitui validação do DNS, TLS, bindings, domínio, resolução de mídia e acesso à rede do destino real. Nenhum deploy realizado.
