# phonebook-backend

Backend do phonebook (Full Stack Open, parte 3).

```powershell
npm install
npm run dev
```

O servidor sobe na porta `3001` (ou na que estiver em `PORT`).

## Rotas

- `GET /api/persons`
- `GET /api/persons/:id`
- `POST /api/persons`
- `DELETE /api/persons/:id`
- `GET /info`

## Variáveis de ambiente

Copie `.env.example` para `.env` e preencha:

- `MONGODB_URI` - string de conexão do MongoDB Atlas
- `PORT` - porta do servidor (opcional)

## Publicação (3.10, 3.11 e 3.21)

No Render (Web Service apontando para este repositório):

- Root directory: `part3/phonebook-backend`
- Build command: `npm install && npm run build:ui`
- Start command: `npm start`
- Environment: `MONGODB_URI` com a string do Atlas

O `build:ui` gera o build de `part2/phonebook` e copia para `dist`, que o express serve.

Endereço do deploy: _preencher depois de publicar_

## Lint

```powershell
npm run lint
```
