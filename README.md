# Link de Cadastro API V2

API V2 construida com abordagem spec-driven.

O objetivo desta base e iniciar a nova geracao do backend com fronteiras corretas desde o comeco:

- `PostgreSQL` para o core do sistema
- `MongoDB` exclusivo para WhatsApp
- `S3` para midia
- `fila + workers` para processamento assincrono
- `Knex` para migrations do core em PostgreSQL
- `Prisma` como ORM para o core e para o dominio Mongo com schemas separados
- servicos organizados por dominio, mesmo antes de eventual separacao fisica

## Documentos iniciais

- `docs/specs/api-v2-master-spec.md`
- `docs/specs/domain-split-and-datastores.md`
- `docs/specs/api-contract-outline.md`
- `docs/specs/implementation-roadmap.md`
- `docs/specs/core-postgres-schema.md`
- `docs/specs/o-n-on-manifesto.md`
- `docs/deployment/railway-setup.md`
- `docs/agents/api-architecture-agent.md`
- `docs/agents/api-core-agent.md`
- `docs/agents/api-chat-agent.md`
- `docs/agents/api-platform-agent.md`

## Intencao da V2

Nascer limpa, com menos acoplamento que o backend atual e pronta para crescer sem transformar WhatsApp, IA e uploads em gargalo do core.

## Regra de persistencia

- `Knex` e responsavel pelas migrations do PostgreSQL
- `Prisma` e responsavel pelo acesso ao banco no codigo da aplicacao
- `MongoDB` continua separado e e modelado por schema Prisma proprio

## Deploy do core no Railway

- o build oficial do Railway deve usar `npm run build:railway`
- esse fluxo valida env critica, gera clients Prisma, aplica migrations do core e so depois builda a API
- o readiness oficial do deploy continua em `/v2/health/ready`

## Caminho real de teste do core Postgres

Use este fluxo para subir um banco novo do zero e validar o core:

1. Defina `CORE_DATABASE_URL` no ambiente.
2. Gere o client do core com `npm run prisma:generate:core`.
3. Aplique a migration do core com `npm run knex:migrate:core`.
4. Popule o banco com `npm run seed:core` ou `npm run db:core:setup`.
5. Valide o codigo com `npm run lint` e `npm run build`.
6. Rode `npm run check:core:drift` para comparar `prisma/core/schema.prisma` com `migrations/core/001_create_core_basics.ts`.

Atalho principal: `npm run db:core:setup`.
Verificacao de drift: `npm run check:core:drift`.

## Login local

Para validar o fluxo ponta a ponta sem mocks, siga este caminho:

1. Defina `CORE_DATABASE_URL` e rode `npm run db:core:setup`.
2. Inicie a API com `npm run start:dev`.
3. Inicie o frontend em `linkDeCadastro-V2` com `npm run dev`.
4. Faça login com `DEV_ADMIN_EMAIL` e `DEV_ADMIN_PASSWORD` do `.env` da API.

Observacoes operacionais:

- a API aceita `APP_ORIGIN`, `NEXT_PUBLIC_FRONTEND_URL` ou `FRONTEND_URL` para CORS
- o readiness oficial continua em `/v2/health/ready`
- se o login falhar, confira se o seed criou o admin e se o navegador aceitou o cookie `v2_refresh_token`

Observacao importante:

- a migration de `migrations/core/001_create_core_basics.ts` esta alinhada ao schema de `prisma/core/schema.prisma`
- as tabelas usam os nomes mapeados do Prisma, mas as colunas seguem o nome dos campos do schema
- esse caminho nao toca no dominio `chat/Mongo`

## Principio de sustentabilidade

A V2 segue o conceito `O -> N -> On`:

- `O`: origem clara do dominio
- `N`: entrada disciplinada do novo
- `On`: sistema sustentavel, ligado e preparado para crescer

Manifesto em `docs/specs/o-n-on-manifesto.md`.
