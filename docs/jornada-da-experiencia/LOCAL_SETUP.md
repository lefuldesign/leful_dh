# Jornada da Experiência em lefuldesign/leful_dh

Na main deste portal, a rota é /jornada-da-experiencia. A aplicação usa TanStack Start com Vite. Para avaliar localmente com Node 24 e npm, use um diretório novo.

```sh
git clone --branch main https://github.com/lefuldesign/leful_dh.git
cd leful_dh
npm install --no-package-lock
npm run homologacao
```

Acesse http://127.0.0.1:4173/jornada-da-experiencia e mantenha o terminal aberto. Esta prévia usa o servidor de desenvolvimento local. A porta 4173 precisa estar livre. Ctrl+C encerra a prévia. Para continuar uma partida, use o mesmo navegador, perfil, endereço e porta. O salvamento é local.

Para validar o projeto, execute npm test, npx tsc --noEmit e npm run build. Os relatórios e imagens 03A descrevem a homologação histórica de 22768f1 com React Router. A integração atual usa a rota TanStack, carregada separadamente pelo roteador, e o layout institucional de leful_dh.

Para revisar a 03C, execute `git switch feature/jornada-experiencia-03c` após o clone e antes da instalação. Em perfil descartável, use Laboratório na barra da Jornada. A observação começa somente com consentimento e ativação. O botão Observando abre os controles. Após interromper, use Avaliação para baixar ou excluir. Recarregar descarta a avaliação e mantém o salvamento normal. Consulte [o protocolo](USER_TEST_PROTOCOL.md) antes de qualquer piloto autorizado.
