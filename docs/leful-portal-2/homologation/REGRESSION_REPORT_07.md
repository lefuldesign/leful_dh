# Regressão e percursos

## V · comandos na branch

- npm test executou 165 testes em 20 arquivos, todos aprovados. Preservados os 160 anteriores. Quatro casos de eventos de sessão e um de recuperação 404 foram adicionados.
- npx tsc --noEmit e npm run build passaram. ESLint nos cinco TS/TSX alterados terminou sem erros e com um aviso react-refresh/only-export-components em auth-context.tsx. O provider e o hook compartilham módulo. O build registra avisos de dependências, incluindo externalização de módulos Node. Sem alteração de configuração para silenciá-los.
- scripts/contrast-07.py passou em oito combinações no build final. O script requer Playwright Python, Chromium e axe-core externos ao pacote da aplicação.
- Regressões sintéticas de cache em [acesso](AUTH_SECURITY_TESTS_07.md). Falhou em três casos antes e passou em quatro após correção. Os testes não enviam credenciais ao provedor.

## Percursos no Worker com saída controlada

| Fluxo | Observação | Estado |
|---|---|---|
| Institucional | Início → Soluções → Auditoria de Conformidade NBR 17225 → Contato. Voltar retornou ao detalhe e reload 200 | V navegação |
| Comercial | Início → Portfólio → CADUX → Workshops Corporativos CADUX → Contato. Voltar e recarregar o serviço deram 200 | V navegação |
| Educação | Academy → Janelas → A Inclusão Digital no Século XXI. Quatro avisos de material ausente. Minha conta levou a /auth com redirect. Volta e reload da unidade 200 | P até o material, B sessão |
| Jornada da Experiência | Ação da Academy abriu /jornada-da-experiencia, retorno à Academy e reload 200 | V integração |
| Jornada da Acessibilidade | Ação de consulta abriu /contato, retorno e reload da Academy 200 | V integração |
| Cliente | /cliente solicitou entrada. Sem login, tarefa, aceite ou entrega reais | B |
| Administração | /admin e /admin/clientes solicitaram entrada. Sem operação de quadro real | B |
| Erros | Caminho inexistente 404, curso inexistente 404 com REST funcional e 500 com REST inacessível | V distinção, R infraestrutura padrão |

O primeiro seletor do ensaio comercial procurava /projetos/cadux. Repetimos com o href observado /projetos/framework-cadux seguido do identificador. Sem alteração de slug. O ensaio de navegação e o teste anônimo antecederam as correções finais de contraste. A última compilação repetiu a suíte, TypeScript, lint e os dois casos visuais corrigidos.

**N** — transmissão de formulário, entrega de e-mail, matrícula, mutações privadas, recuperação com token, publicação e sessões dos jogos. **P** — catálogos sujeitos a alterações externas. Nenhum motor ou serviço foi modificado.
