# Security First Pass - API V2

## Estado atual

- sessao com access token e refresh token ja existe no dominio de identidade;
- refresh token fica em cookie `HttpOnly` e o access token segue no cliente para chamadas autenticadas;
- `users`, `courses`, `events`, `media` e `admin/agents` ja possuem protecao basica de auth e RBAC;
- `CORS` e headers de seguranca basicos ja estao no bootstrap;
- upload segue allowlist de tipo e limite de tamanho, agora parametrizados por ambiente;
- o core ainda depende de reconciliacao entre `Knex` e `Prisma` antes de deploy confiavel em producao.

## Riscos priorizados

### P0

- drift entre `prisma/core/schema.prisma` e `migrations/core`, especialmente em enums, colunas de auth e tabelas novas do core;
- seeds e deploy podem parecer corretos enquanto o banco real ainda nao representa o schema que a API espera;
- secrets criticos ainda dependem de configuracao manual correta em Railway e ambientes locais;
- auth ainda usa fallback de admin por ambiente, adequado para bootstrap, mas nao para operacao final.

### P1

- falta rate limiting em auth, webhooks, upload e operacoes administrativas;
- falta auditoria estruturada de login, alteracao de usuario, seed e presign de upload;
- falta politica explicita de rotacao de secrets para JWT, webhook e Evolution;
- falta politica de execucao segura para seed e migrations no deploy;
- o repositorio do core ainda cai para fallback em dev quando o Postgres falha, o que ajuda bootstrap, mas exige observabilidade clara.

### P2

- falta checklist de privilegio minimo para usuarios do Postgres, bucket e credenciais de CI/CD;
- falta baseline de incident response para perda de token, falha de seed e drift de schema;
- falta politica de secret manager centralizado e segregacao por ambiente.

## Controles obrigatorios para Fase 0 e Fase 1

1. Reconciliar `Knex` e `Prisma` do core antes de qualquer deploy de producao.
2. Garantir `JWT_ACCESS_SECRET`, `JWT_REFRESH_SECRET`, `WEBHOOK_SHARED_SECRET` e credenciais S3 distintos por ambiente.
3. Executar seeds com senha nao padrao fora de desenvolvimento.
4. Restringir `APP_ORIGIN` por ambiente real e revisar `CORS` em preview e producao.
5. Definir politica de upload por ambiente com `S3_ALLOWED_CONTENT_TYPES`, `S3_MAX_UPLOAD_BYTES` e prefixo dedicado.
6. Manter RBAC nas rotas administrativas e cobrir isso com testes.
7. Registrar eventos sensiveis sem vazar payload, senha, token ou cookie.

## Backlog recomendado

- criar migration incremental para alinhar `users`, `courses` e `events` ao schema Prisma atual;
- definir estrategia final para descontinuar login via admin de ambiente;
- adicionar rate limiting e bloqueio progressivo em login e refresh;
- documentar pipeline de deploy Railway com ordem: generate -> migrate -> seed opcional -> start;
- adicionar verificacao de readiness real para Postgres no deploy;
- revisar privilegios do bucket S3 e separar bucket ou prefixos por ambiente;
- testar rollback de migration e seed idempotente;
- adicionar smoke tests autenticados em CI para `auth/me`, `users/me` e `media/presign`.
