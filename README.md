# AtlasPAY.World Frontend

Landing page, autenticação merchant e dashboard operacional AtlasPAY.World.

## Rotas

- `/` — landing page pública;
- `/login` — login ligado ao Atlas CORE;
- `/register` — criação do merchant e sandbox;
- `/dashboard` — saldos, performance e pagamentos reais quando autenticado;
- `/dashboard` sem sessão — demonstração claramente identificada.

## Desenvolvimento

```bash
cp .env.example .env.local
npm ci
npm run dev
```

O frontend corre em `http://localhost:3000` e usa a API definida por
`NEXT_PUBLIC_API_URL`. O backend é a fonte autoritativa para estados, permissões
e valores financeiros.

## Produção

```bash
docker build \
  --build-arg NEXT_PUBLIC_API_URL=https://api.atlaspay.world/api/v1 \
  -t atlaspay-frontend .
docker run --rm -p 3000:3000 atlaspay-frontend
```
