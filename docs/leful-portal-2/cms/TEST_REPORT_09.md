# Testes e evidências

Na branch da tarefa, npm test passou em 22 arquivos com 188 testes, 170 anteriores e 18 novos. npx tsc --noEmit, ESLint dos módulos TS/TSX alterados e npm run build terminaram com código zero. Prévia de produção não publicada.

## Cobertura controlada

- src/components/admin/editorial.test.tsx exercita edição, prévia sem salvar, recusa e confirmação, validação, gravação simulada por updatePageTexts e releitura por listContent até Home e Academy. O registro de Academy inclui destinos obrigatórios legados. O primeiro ensaio vazio falhou e a fixture foi corrigida sem remover a exigência.
- Testes de fragmentos antigos, chamada interna, visibilidade, limites de formato, reserva indevida, erro de escrita, invalidação das duas chaves, ordem na consulta, retirada sem apagar, alternativa de imagem e uso aninhado. RPC simulada verdadeira, falsa e com erro. Sem comprovação de RLS real.
- Chromium em ambiente isolado com EditorialEditor e componentes públicos reais, adaptador de links simples, validação local e sessionStorage para simular persistência. Sem painel autenticado, Supabase ou dados reais. Conferimos Tab do seletor ao título, edição, prévias 390 e 1280, confirmação e recarga no mesmo navegador. Os títulos permaneceram após recarregar. A primeira repetição do perfil de zoom excedeu o tempo de espera. Nova execução isolada em perfil limpo completou o fluxo.
- Editor e leitura de ambas as páginas em 320, 390, 768 e 1440 px sem exceder largura da janela. A 200% em 1440, 720 px úteis e 720 de conteúdo nos quatro casos. Oito varreduras axe-core nas extremidades, grupos wcag2a, wcag2aa, wcag21aa e wcag22aa, sem violações detectadas. A prévia tem rolagem interna. Sem certificação integral, leitor de tela real ou validação de todo o painel.
- O ensaio visual precedeu as duas últimas proteções de estado no serviço e a ocultação de campos antigos de serviços. Suíte, lint, TypeScript e build foram repetidos após esses ajustes.

| Dados sintéticos | Editor isolado | Leitura após edição |
|---|---|---|
| Projetos para uma cidade acessível | [Home](screenshots/home-editor.jpg) | [Home](screenshots/home-leitura.jpg) |
| Como pesquisar em equipe? | [Academy](screenshots/academy-editor.jpg) | [Academy](screenshots/academy-leitura.jpg) |

Faltam navegação autenticada entre rotas, publicação e recarga reais, invalidação entre sessões, upload e exclusão controlados, negativa por perfil e QA das demais famílias. Não usar os resultados como autorização de produção.

## 09B.2 · Integração da main ef88dce com o CMS 176dcb9

- npm test passou com 188 testes em 22 arquivos. npx tsc --noEmit, ESLint nos módulos TS e TSX do diff do CMS e npm run build terminaram com código zero.
- Os 17 arquivos de public/brand são idênticos aos de .output/public/brand. No Wrangler local, cada URL respondeu 200, com tipo de imagem e corpo igual ao arquivo do repositório. PNG oficial de 69.684 bytes, 1227 × 1227 px, SHA-256 05a81b8adc996aab11f780a0af75de301a574a94643cb50631eea13f8470b742.
- Chromium no build local em /, /auth, /academy e /identidade-visual. Respostas 200, imagem oficial com dimensões naturais corretas e sem excesso horizontal em 320, 390, 768 e 1440 px. A primeira amostra da Academy capturou o carregamento. Repetição com espera de 5,5 segundos confirmou o título e a apresentação nas quatro larguras.
- Wrangler com saída mediada apenas para GET público REST e navegador limitado à origem local. Sem autenticação no Lovable, gravação, deploy ou verificação de domínio publicado. Resultados de zoom e axe anteriores pertencem ao ensaio isolado da Tarefa 09.
