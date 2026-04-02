# Deployment and Secrets - API V2

## Railway

- usar `npm run build:railway` como build oficial do Railway;
- configurar `CORE_DATABASE_URL` e `CHAT_DATABASE_URL` por ambiente, sem reuso entre preview e producao;
- configurar `APP_ORIGIN` com os dominios reais separados por virgula quando necessario;
- usar `/v2/health/ready` como readiness real do deploy;
- garantir secrets unicos para:
  - `JWT_ACCESS_SECRET`
  - `JWT_REFRESH_SECRET`
  - `WEBHOOK_SHARED_SECRET`
  - `EVOLUTION_API_KEY`
  - `AWS_ACCESS_KEY_ID`
  - `AWS_SECRET_ACCESS_KEY`
- tratar seed como passo controlado, nao automatico, enquanto o schema do core estiver em consolidacao.

## Ordem recomendada no Railway

1. validar env critica com `npm run core:deploy:preflight`;
2. gerar clients Prisma;
3. aplicar `npm run knex:migrate:core`;
4. buildar a API;
5. subir a aplicacao;
6. deixar o Railway observar `/v2/health/ready`.

## Readiness do core

- `GET /v2/health` continua como liveness simples;
- `GET /v2/health/ready` valida env obrigatoria e operacao minima do core PostgreSQL;
- readiness so deve ficar verde quando o Postgres responder e o modelo `users` estiver operacional;
- fallback de desenvolvimento no repositorio do core nao deve ser usado como sinal de prontidao em Railway.

## Migrations do core

- `knex:migrate:core` e `knex:status:core` executam via `knexfile.js` e migrations `.js`;
- a tabela de controle das migrations do core fica em `knex_core_migrations`;
- falha de migration deve quebrar o build do Railway antes do readiness entrar em jogo.

## Conectividade

- se `CORE_DATABASE_URL` apontar para host interno do Railway, a conexao local fora do Railway pode falhar mesmo com env correta;
- para teste local real, usar uma URL publica do Postgres ou executar o fluxo dentro do ambiente Railway;
- o fato de `prisma generate`, `build` e `lint` passarem nao substitui uma conexao real com o banco.

## Seeds

- `DEV_ADMIN_PASSWORD` deve ser nao padrao fora de desenvolvimento;
- nunca usar seed de bootstrap como estrategia permanente de administracao;
- seeds devem ser idempotentes e auditaveis;
- quando o schema do core mudar, revisar seed e migration juntos.

## Observacoes importantes

- o dominio `chat/Mongo` fica fora deste checklist, salvo dependencia de secrets e webhooks;
- hoje o bootstrap do core ainda tolera banco indisponivel em dev com fallback, o que nao deve ser tratado como readiness de producao;
- antes de abrir deploy oficial, criar um checklist de smoke test para auth, users, media e migrations.
