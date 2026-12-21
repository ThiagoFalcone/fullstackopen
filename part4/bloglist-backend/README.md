# bloglist-backend

Backend do blog list (Full Stack Open, parte 4).

```powershell
npm install
npm run dev
```

Copie `.env.example` para `.env` e preencha `MONGODB_URI`, `TEST_MONGODB_URI` e `SECRET`.

## Rotas

- `GET /api/blogs`
- `POST /api/blogs` (precisa de token)
- `PUT /api/blogs/:id`
- `DELETE /api/blogs/:id` (precisa de token, só o criador exclui)
- `GET /api/users` e `POST /api/users`
- `POST /api/login`

## Testes

`npm run start:test` sobe o servidor usando `TEST_MONGODB_URI` e liga a rota `POST /api/testing/reset`, que apaga blogs e usuários. Ela só existe com `NODE_ENV=test` e é usada pelos testes e2e da parte 5.

Os testes de API usam o banco de `TEST_MONGODB_URI` e apagam os dados dele. Nunca aponte para o banco de produção.

```powershell
npm test
npm run lint
```
