# Railway Setup

## Objetivo

Padronizar o deploy da API V2 no Railway com foco no core PostgreSQL.

## Base adotada

- builder `RAILPACK`
- build command `npm run build:railway`
- start command `npm run start`
- healthcheck em `/v2/health/ready`

## Arquivos relevantes

- `railway.json`
- `.railwayignore`
- `.env.example`
- `knexfile.js`
- `scripts/check-core-deploy-env.cjs`

## Variaveis de ambiente minimas

- `NODE_ENV`
- `PORT`
- `APP_NAME`
- `APP_ORIGIN`
- `CORE_DATABASE_URL`
- `CHAT_DATABASE_URL`
- `JWT_ACCESS_SECRET`
- `JWT_REFRESH_SECRET`
- `COOKIE_SECRET`
- `WEBHOOK_SHARED_SECRET`

## Variaveis de integracao

- `AWS_REGION`
- `AWS_S3_BUCKET_NAME`
- `AWS_ACCESS_KEY_ID`
- `AWS_SECRET_ACCESS_KEY`
- `AWS_S3_PUBLIC_BASE_URL`
- `QUEUE_REDIS_URL`

## Fluxo recomendado

1. Railway executa `npm run build:railway`.
2. O preflight valida env critica do core.
3. Prisma gera os clients do core e do chat.
4. `npm run knex:migrate:core` aplica as migrations do PostgreSQL.
5. A API e buildada.
6. O start sobe `dist/main.js`.
7. Railway acompanha `/v2/health/ready`.

## Ambientes recomendados

### Staging

- banco e buckets isolados;
- dominio separado;
- secrets proprios;
- logs e metricas habilitados.

### Production

- bancos finais;
- secrets selados;
- dominio oficial;
- healthcheck obrigatorio;
- placeholders proibidos no preflight.

## Notas

- Railway disponibiliza variaveis para build e runtime;
- mudancas de variaveis precisam ser promovidas e redeployadas;
- o build deve falhar cedo se env critica do core estiver ausente ou com placeholder em production;
- as migrations do core sao executadas no build via `knex` com `knexfile.js`;
- URLs internas como `*.railway.internal` normalmente so resolvem dentro do ambiente Railway;
- a V2 deve manter servicos e ambientes explicitos desde o comeco.
