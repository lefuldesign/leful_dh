# Modelo de ficha e manutenção

Em src/components/portal2/portfolio, ProjectPage consulta o mesmo cache público do loader. ProjectDetail recebe o item editorial e os demais trabalhos elegíveis. O título do cadastro define o slug, o ID resolve a ficha. Alterar o título não exige redirecionar todos os links. Em /CasePlaceBe o ID conhecido é consultado com a mesma validação.

| Campo | Uso editorial |
|---|---|
| name, category, summary | Abertura com nome de apresentação, recorte principal e contexto. Descrever a solução somente no estágio comprovado |
| question | Uma pergunta específica que esclarece a situação de uso |
| approach | Processo ou mecanismo descrito nas fontes. Marcar propostas como tais |
| contribution | Papel atribuível à LeFul, exibido no cartão e na página apenas quando confirmado |
| evidence | Evidência, publicação, aprendizagem ou resultado acompanhado de referência. Uma menção bibliográfica não prova eficácia |
| credits | Autoria e participação nominal só após autorização |
| related | IDs relacionados, resolvidos apenas entre fichas públicas revisadas |
| reading, service | Link contextual de leitura, programa ou serviço. Revalidar o destino ao editar ou retirar uma oferta |
| art, featured | Tratamento gráfico e autorização de destaque independentes |
| Continuidade | Row para navegação e Link para /contato com state.assunto igual ao nome editorial. O contexto é de navegação, sem garantia de persistência após copiar a URL |

## Aplicação a novos trabalhos

Verificar registro, propósito, versão, contribuição, direitos e evidência. Escolher uma única categoria. Aprovar texto curto, slug de origem e relações. Associar o ID em catalog.ts e revisar as variantes pública, vazia e retirada. Não introduzir imagem do CMS sem nova verificação e autorização de uso. Remover um registro da consulta pública remove também seus vínculos dinâmicos. As URLs de serviços e Academy são referências explícitas, sem criação automática de conteúdo.

Uma identidade pode usar título gráfico, pergunta e créditos confirmados. Uma pesquisa pode citar uma publicação. Uma formação pode encaminhar à Academy. Sem documentação, omitir resultados e créditos. O modelo não exige captura de software ou ficha comercial. A tela de revisão não é erro de rede. IDs inexistentes usam o 404 existente e falhas de serviço usam ContentError.
