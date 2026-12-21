# bloglist-e2e

Testes end-to-end do blog list (Playwright), exercicios 5.17 em diante.

## Como rodar

1. Backend em modo de teste (usa `TEST_MONGODB_URI` e apaga os dados dele):

```powershell
cd ..\..\part4\bloglist-backend
npm run start:test
```

2. Frontend:

```powershell
cd ..\..\part5\bloglist-frontend
npm run dev
```

3. Testes (na primeira vez instale o navegador com `npx playwright install chromium`):

```powershell
npm test
```
