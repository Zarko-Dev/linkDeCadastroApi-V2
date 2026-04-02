# Core PostgreSQL Schema

Este documento define o banco `core` da `linkDeCadastroApi-V2` com base no domínio real da V1:

- `linkdecadastro-app`
- `backEnd-linkdecadastro`

## Escopo do core

Entra no `PostgreSQL`:

- identidade e perfil de usuário
- cursos, aulas, comentários e progresso
- eventos, inscrições e gestão por município/turma
- matrículas, cotas regionais e turmas de curso
- notificações
- pipeline de CRM do sistema principal

Fica fora do `PostgreSQL core`:

- chat
- WhatsApp
- mensagens
- canais
- quick responses
- auth state do WhatsApp
- payloads/webhooks de provedores

Esses itens devem permanecer no `MongoDB` do domínio `chat`.

## Origem do desenho

O schema foi consolidado a partir de:

- `linkdecadastro-app/prisma/schema.prisma`
- `backEnd-linkdecadastro/prisma/schema.prisma`
- serviços do backend legado em `auth`, `user`, `courses`, `lessons`, `events`, `registrations`, `notifications` e `admin-crm`

## Decisões de modelagem

- IDs migrados para `UUID` em vez de `ObjectId`.
- `User.password` foi normalizado para `passwordHash`.
- `User.isActive` entrou como controle operacional da V2.
- `Course.status` virou enum dedicado em vez de `String`.
- `createdBy` de curso e evento virou relação explícita com `User`.
- O CRM legado em coleção raw `crm_contact_pipelines` foi convertido para tabela relacional.
- Campos e relações exclusivos de `chat/WhatsApp` foram removidos do core.

## Entidades principais

- `User`
- `Event`
- `MunicipalityLimit`
- `MunicipalityClass`
- `Registration`
- `Course`
- `Lesson`
- `Enrollment`
- `CourseRegionQuota`
- `CourseClass`
- `LessonProgress`
- `Comment`
- `Notification`
- `CrmContactPipeline`

## Próximos passos

1. Gerar migration inicial do core.
2. Revisar DTOs/repositórios da V2 para alinhar com os novos enums e relações.
3. Criar plano de migração de dados da V1 Mongo -> V2 PostgreSQL para o domínio core.
4. Manter o domínio `chat` em `MongoDB` com referências ao core apenas por `userId`/IDs públicos.
