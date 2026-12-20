# Caderno visual · antes e depois

Capturas reais em Chromium local, sessão anônima, com leitura pública via proxy autorizado. Antes em 88cc465. Depois em desenvolvimento com S1 ligada. Desktop de 1440 × 900 e celular simulado de 390 × 844. A navegação desktop está no topo de cada página. O detalhe novo inclui rolagem completa para registrar as limitações comerciais. As demais capturas representam a primeira dobra ou o menu aberto. A versão anterior é evidência histórica, inclusive quando contém alegações que não foram reutilizadas.

## Home e navegação desktop

| Antes | Depois |
|---|---|
| ![Abertura anterior em fundo escuro](screenshots/antes-home-1440.jpg) | ![Nova abertura com mensagem, ações e estrutura em camadas](screenshots/depois-home-1440.jpg) |

## Home e navegação móvel

| Antes | Depois |
|---|---|
| ![Home anterior no celular](screenshots/antes-home-390.jpg) | ![Abertura com ações empilhadas](screenshots/depois-home-390.jpg) |
| ![Menu anterior expandido](screenshots/antes-menu-390.jpg) | ![Menu aberto com Minha conta](screenshots/depois-menu-390.jpg) |

## Soluções

| Antes | Depois |
|---|---|
| ![Carrossel anterior](screenshots/antes-solucoes-1440.jpg) | ![Índice de necessidades e primeira oferta](screenshots/depois-solucoes-1440.jpg) |
| ![Serviços anteriores no celular](screenshots/antes-solucoes-390.jpg) | ![Pergunta e primeira ficha no celular](screenshots/depois-solucoes-390.jpg) |

## Auditoria

| Antes | Depois |
|---|---|
| ![Detalhe anterior da auditoria](screenshots/antes-detalhe-1440.jpg) | ![Detalhe com proposta interna de escopo](screenshots/depois-detalhe-1440.jpg) |
| ![Detalhe anterior no celular](screenshots/antes-detalhe-390.jpg) | ![Sequência completa da minuta no celular](screenshots/depois-detalhe-390.jpg) |

## Controle de regressão

O primeiro ensaio detectou uma imagem quebrada antes da hidratação. A versão registrada começa pelo ícone local e só troca após carregamento confirmado. A assinatura original hospedada permanece dependente de validação. Os testes de 320 e 768 px também integram o [relatório de acessibilidade](ACCESSIBILITY_REPORT_03.md).

No Worker compilado, após aguardar hidratação, a Academy, o endereço antigo de Janelas e /projetos exibiram os títulos esperados. Janelas chegou ao percurso canônico. /BrandingPage, /CasePlaceBe, /cursogc, /identidade-visual, /sobre, /manifesto, /politica, /contato e /jornada-da-experiencia responderam 200. /admin/clientes e /minha-conta redirecionaram a sessão anônima a /auth no navegador. Nenhum conteúdo de cliente foi acessado. Sem regressão identificada nessa amostra. Permanecem pendentes telas internas, comparação em dispositivo real e URLs externas de mídia.
