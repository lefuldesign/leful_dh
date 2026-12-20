# Identidade e mídias

**V · Origem.** src/assets/leful-official-identity.png.asset.json, introduzido em 15aa012, registra leful-official-identity.png, image/png, 69.684 bytes. O campo r2_key indica o objeto original sob a/v1, com projeto e identificador do ativo. O campo url aponta para /__l5e/assets-v1/befab497-a547-4296-af28-a4c55905b6f6/leful-official-identity.png. O manifesto é uma referência. Não foi encontrado blob com esse tamanho no histórico Git local examinado.

**R · P1.** As duas prévias compiladas retornaram 404. GET público em https://www.leful.com.br nesse mesmo caminho retornou 200 text/html, 1.075 bytes, idênticos à Home do domínio. Não é PNG. O domínio indicado no README não comprova qual versão está hospedada. A referência legada de Navbar.jsx ao objeto público img/Marca_LeFul0.png respondeu 200 image/png, 300 × 300, 9.427 bytes. É um recurso diferente do manifesto. O resultado anterior de bucket indisponível não se repetiu. Não substituir nem inferir direitos.

**P · Aplicação.** Home.tsx, Chrome.tsx, BrandFoundations e /auth dependem da assinatura. A navegação e o rodapé mantêm o favicon existente (PNG 64 px). Essa alternativa não valida o original. Na amostra do portfólio houve imagem com largura intrínseca de 300 px. A Academy usa ilustração vetorial decorativa. Imagens inspecionadas têm atributo alt. Sem auditoria exaustiva de significado, créditos ou imagens de fundo.

**B · Recuperação.** Com autorização do proprietário, o gestor de ativos deve conferir projeto, chave, versão e integridade no Lovable/R2, recuperar o binário original ou restaurar versão aprovada. Infraestrutura deve verificar o mapeamento do caminho antes do fallback HTML, tipo, cache e permissões do objeto específico. Validar HTTP 200, assinatura PNG, tamanho e comparação visual com o original nas quatro superfícies. Se houver divergência, reverter o mapeamento ou versão. Não abrir buckets privados.

**N.** Sem acesso ao objeto na origem, restauração, substituição, alteração de cor ou invalidação de CDN.
