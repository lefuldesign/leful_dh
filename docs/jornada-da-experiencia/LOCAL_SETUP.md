# Homologação local da Jornada 03E

Use Node 24 e npm em um clone autorizado. Para revisar o PR, selecione a branch indicada. Após integração, use a main que contém a revisão aprovada.

```sh
git clone https://github.com/lefuldesign/leful_dh.git
cd leful_dh
git switch feature/jornada-experiencia-03e
npm install --no-package-lock
git status --porcelain
git rev-parse HEAD
npm run build
npm run preview
```

Confirme árvore limpa antes do build. Acesse http://127.0.0.1:4219/jornada-da-experiencia e deixe o terminal aberto. O npm obtém Wrangler 4.176.0 na primeira execução. O comando usa a configuração Cloudflare gerada pelo Nitro, o .env autorizado na raiz e loopback na porta 4219. Mantenha a porta livre. Encerre com Ctrl+C. Não execute comandos de deploy. Em caso de alteração de revisão, encerre, recompile e reinicie. Verifique o SHA indicado em Laboratório.

A aplicação institucional exige Supabase acessível, certificados válidos e configuração de ambiente autorizada. SUPABASE_URL e SUPABASE_PUBLISHABLE_KEY atendem ao conteúdo público no servidor. VITE_SUPABASE_URL e VITE_SUPABASE_PUBLISHABLE_KEY são incorporadas ao cliente. Não use credenciais privilegiadas ou altere políticas de acesso para testar. Um Worker local ainda pode fazer chamadas a serviços reais. Não envie formulários.

Para desenvolvimento com recarga automática, use npm run homologacao e http://127.0.0.1:4173/jornada-da-experiencia. O armazenamento do navegador depende da origem, inclusive da porta. O SHA fica ausente em desenvolvimento. Não aceitar esses arquivos em um piloto.

## Verificar a compilação

Em outro terminal na raiz, com Python, Playwright e Chromium disponíveis, execute o roteiro sintético atualizado. O nome do arquivo preserva sua origem na 03D.

```sh
python docs/jornada-da-experiencia/rehearsal03d.py
JOURNEY_URL=http://127.0.0.1:4219/jornada-da-experiencia LAB_OUTPUT=/tmp/je-03e python docs/jornada-da-experiencia/keyboard03c.py
npm test
npx tsc --noEmit
npx eslint scripts/preview.mjs src/components/jornadaExperiencia src/lib/jornadaExperiencia src/routes/jornada-da-experiencia.tsx vite.config.ts
```

Se necessário, informe CHROMIUM com o caminho do executável. Execute apenas ensaios sintéticos. Veja [diagnóstico](PREVIEW_DIAGNOSIS_03E.md) e [critérios de liberação](PRE_PILOT_RELEASE_CHECKLIST.md).
