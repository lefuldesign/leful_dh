# Estabilização da Jornada 03E

**A Jornada está disponível para homologação local sintética. A liberação do piloto e a homologação integral do portal continuam pendentes.**

Após os [dois merges autorizados](INTEGRATION_REPORT_03E.md), a branch feature/jornada-experiencia-03e foi criada a partir de be91368. A alteração usa a ferramenta oficial da Cloudflare para servir o build Nitro e atualiza a identificação da entrega para 03E. O SHA continua dinâmico. Não houve alteração de regras, conteúdo do jogo, persistência, autenticação ou banco.

Executar npm run build e npm run preview em árvore limpa conforme o [guia local](LOCAL_SETUP.md). Acessar http://127.0.0.1:4219/jornada-da-experiencia. O comando não publica o projeto. O [diagnóstico](PREVIEW_DIAGNOSIS_03E.md) distingue a falha anterior de entrada do servidor das falhas de conteúdo institucional.

Os [testes](QUALITY_REPORT_03E.md) preservaram as quatro partidas e o isolamento dos dados. Continuam pendentes Início e Contato em rede autorizada, confirmação do Lovable, parecer sobre lint global, tecnologias assistivas reais e preenchimento institucional do consentimento. Seguir a [lista pré-piloto](PRE_PILOT_RELEASE_CHECKLIST.md).

Nenhuma sessão com participantes, convite ou publicação manual. A direção ainda precisa decidir sobre a integração da 03E e, separadamente, sobre a avaliação humana.
