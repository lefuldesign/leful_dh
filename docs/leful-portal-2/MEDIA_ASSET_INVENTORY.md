# Ativos e condições de uso

Fontes locais. Os 18 descritores src/assets/*.asset.json apontam para recursos hospedados. Tamanho declarado em bytes, sem garantia de disponibilidade. A coluna de referência mostra até três consumidores textuais diretos. Referências dinâmicas ou via CSS exigem conferência. public contém favicon.png e robots.txt. A prévia local não reproduz integralmente o serviço de recursos do Lovable.

| Nome lógico | Bytes | Referências | Ação |
|---|---:|---|---|
| Novo_EPUB3.epub | 8594379 | — | Testar leitura, sumário e licença |
| janelas-book-cover.jpg | 84664 | — | Conferir capa e alternativa |
| janelas-hero-course.jpg | 184976 | — | Conferir capa e alternativa |
| leful-architecture.jpg | 676867 | Sobre.jsx | Conferir recorte e direitos |
| leful-circuit-wall.jpg | 760083 | BrandPages.css | Conferir recorte e direitos |
| leful-dark-wall.jpg | 513394 | BrandPages.css | Conferir recorte e direitos |
| leful-design-house-wallpaper.png | 28470 | — | Conferir recorte e direitos |
| leful-estudio-referencia.png | 2417593 | BrandFoundations.tsx | Conferir recorte e direitos |
| leful-official-identity.png | 69684 | auth.tsx • Home.tsx • BrandFoundations.tsx | Validar versão e proporções |
| leful-papelaria.png | 47542 | BrandFoundations.tsx | Conferir recorte e direitos |
| leful-peca-arquitetura.jpg | 456035 | BrandFoundations.tsx | Conferir recorte e direitos |
| leful-peca-conceito-codigo.jpg | 398665 | BrandFoundations.tsx | Conferir recorte e direitos |
| leful-peca-sistema.jpg | 614203 | BrandFoundations.tsx | Conferir recorte e direitos |
| leful-peca-sob-medida.jpg | 414153 | BrandFoundations.tsx | Conferir recorte e direitos |
| leful-sinalizacao.png | 103140 | BrandFoundations.tsx | Conferir recorte e direitos |
| leful-studio.png | 2417593 | — | Conferir recorte e direitos |
| leful-symbol-relief.jpg | 262116 | Academy.jsx | Conferir recorte e direitos |
| leful-technological-geometry.png | 1609844 | BrandPages.css | Conferir recorte e direitos |

## Distribuição e lacunas

- Navbar e manuais dependem da identidade oficial. Foi visível um símbolo quebrado no navegador local e texto alternativo truncado em largura estreita. Confirmar o original e o carregamento no domínio autorizado antes de solicitar nova marca.
- O seed de catálogo também usa Firebase. Ver nomes no [inventário](SERVICES_PRODUCTS_INVENTORY.md). Não transcrever URLs assinadas. Verificar autoria, consentimento, contexto de uso, prazo, texto alternativo, dimensões, recortes e versão para baixo consumo de dados. Não tratar fotos de banco como prova de projeto.
- BrandImage oferece estado de indisponibilidade. Na Unidade 1 e no curso estático, a mensagem substitui a imagem. Solicitar capa, ilustração didática e descrição longa quando portadora de conteúdo. Para cursos, levantar legenda, transcrição, audiodescrição, arquivo acessível e licença por aula.
- Em src/lib/media e api/public/media/$, site-media usa entrega assinada. restricted-media e arquivos de cliente exigem circuitos privados. Não reutilizar material reservado em portfólio. Nenhum objeto privado foi aberto.
- Proposta de registro por ativo — identificador, produto, fonte, titular, licença e expiração, visibilidade, texto alternativo, ponto focal, variações, substituto, responsável e última validação. Solicitar primeiro marca e cases autorizados, depois capas e diagramas. Não produzir imagens antes de confirmar as lacunas.
