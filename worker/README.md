# Backend do painel de notícias

## Desenvolvimento local

1. Rode `npm ci`.
2. Crie ou complemente o arquivo ignorado `.env.local` na raiz. Defina `SESSION_SECRET` com um valor aleatório gerado por `node -p "require('node:crypto').randomBytes(32).toString('hex')"` e adicione `ORIGEM_LOCAL=http://127.0.0.1:8787`.
3. Rode os comandos abaixo na raiz.

```sh
npx wrangler d1 migrations apply DB --local
npx wrangler dev --local --ip 127.0.0.1 --port 8787 --env-file .env.local
```

O Wrangler simula o envio do e-mail e mostra no log o caminho do arquivo com o link. Se a configuração local omitir o binding `EMAIL`, o Worker imprime o link no console. Abra o endereço indicado em `ORIGEM_LOCAL`. As chamadas POST, PUT e DELETE do navegador usam a mesma origem. Ao testar com curl, envie o cabeçalho `Origin: http://127.0.0.1:8787`.

O painel fica em `/painel` (o antigo `/admin` redireciona). O link abre `/painel/entrar/`. A página deve enviar o token em JSON para `POST /api/auth/entrar`. O limite de envio é de um link por minuto e dez em qualquer janela de 24 horas. As listas da API retornam arrays de notícias. A edição por PUT recebe todos os campos da notícia, exceto o ID e os horários preenchidos pelo Worker.

## Antes de publicar

- Na conta Cloudflare do Instituto, crie o D1 `ijb-noticias` e o bucket R2 `ijb-midia`. Substitua o UUID do D1 em `wrangler.jsonc` e aplique as migrações com `npx wrangler d1 migrations apply DB --remote`.
- Habilite o envio para o domínio do remetente configurado em `EMAIL_REMETENTE` e verifique cada e-mail de `ADMIN_EMAIL` (hoje `institutojoaodebarro.adm@gmail.com` e `contato@mdsdigital.com.br`) como destino no Email Routing. Na tela de acesso, a pessoa digita o próprio e-mail e o link só é enviado se ele estiver na lista.
- Cadastre um segredo de produção com `npx wrangler secret put SESSION_SECRET`. Mantenha `ORIGEM_LOCAL` apenas no ambiente local.
- Inclua as páginas do painel na exportação estática e valide a entrega real do link na conta do Instituto.
