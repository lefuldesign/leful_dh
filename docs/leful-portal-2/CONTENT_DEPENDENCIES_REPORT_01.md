# Conteúdo e ativos · Etapa 01

## Diagnóstico diferencial

- O SSR renderizou a interface de falha no HTTP 500. O erro de leitura chegou por ensureQueryData, via content.functions.ts ou course.functions.ts. A falha geral de inicialização do Vite preview da auditoria é distinta e foi tratada no #4.
- SUPABASE_URL e SUPABASE_PUBLISHABLE_KEY estavam disponíveis. O cliente público não exige sessão administrativa. GET com select=id e limit=1 em page_texts, servicos, projetos, academy_itens e courses pelo Node sem proxy resultou em ECONNREFUSED ou ETIMEDOUT. Com --use-env-proxy e confiança do sistema, cinco respostas JSON 200. No ensaio do Worker as sete tabelas, incluindo unidades e aulas, responderam 200 pelas consultas reais. Nenhum 401/403 observado nessas leituras.
- A troca da saída de rede foi suficiente para recuperar o mesmo artefato. Sem evidência de erro de certificado nas leituras bem-sucedidas, sem desabilitar TLS. O ponto exato de falha dentro da rede do workerd não foi isolado. Não há evidência de indisponibilidade em produção.
- page_texts usa single(). Uma linha essencial ausente ou duplicada continua sendo erro de integridade, não uma página preenchida artificialmente. Não se alterou a base para provocar esse cenário. Um curso inexistente após leitura bem-sucedida é ausência legítima e retorna 404.

## Marca

A URL original de Marca_LeFul0.png em Navbar.jsx retornou HTTP 400 com código NoSuchBucket e status interno 404. Confirmar bucket img, origem e disponibilidade com o proprietário sem tornar recursos privados públicos. A URL relativa de src/assets/leful-official-identity.png.asset.json retornava HTML 200 em vez de PNG na prévia. Após correção retorna 404 nas portas 4219 e 4272. Verificar a resolução de /__l5e/assets-v1/ no ambiente Lovable autorizado. Não copiar, trocar nem redimensionar a marca.

Reproduzir com GET do src original e do campo url do manifesto em cada origem, conferindo código, Content-Type e decodificação da imagem. Preservar alt, direitos e proporções. Verificar novamente na rede de homologação antes do aceite. Sem leitura de conta privada, alteração em Storage, credenciais gravadas ou mudanças de acesso.
