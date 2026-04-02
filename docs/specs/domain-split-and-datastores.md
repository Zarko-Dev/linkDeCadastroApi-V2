# Domain Split And Datastores

## PostgreSQL - Core oficial

Entidades esperadas no `PostgreSQL`:

- users
- roles
- permissions
- profiles
- courses
- course_lessons
- course_classes
- course_region_quotas
- enrollments
- events
- municipality_limits
- municipality_classes
- registrations
- crm_contacts
- notifications
- admin_settings
- audit_logs

## MongoDB - WhatsApp exclusivo

Coleções esperadas no `MongoDB`:

- whatsapp_channels
- whatsapp_sessions
- whatsapp_contacts
- whatsapp_conversations
- whatsapp_messages
- whatsapp_message_events
- whatsapp_campaigns
- whatsapp_campaign_logs
- whatsapp_webhook_raw
- whatsapp_ai_context
- whatsapp_route_state

## S3 - mídia

Buckets ou prefixos esperados:

- `uploads/banners/`
- `uploads/chat-media/`
- `uploads/documents/`
- `uploads/course-assets/`
- `tmp/processed/`

## Regra de fronteira

### Vai para PostgreSQL quando

- o dado for parte do core do negócio;
- houver forte integridade relacional;
- o dado participar de regras administrativas e relatórios principais;
- a entidade existir mesmo sem WhatsApp.

### Vai para MongoDB quando

- o dado for do domínio de WhatsApp;
- houver alto volume ou payload flexível;
- a estrutura variar por tipo de mensagem/evento;
- o histórico bruto for importante.

### Vai para S3 quando

- o conteúdo for binário;
- houver necessidade de servir mídia;
- o tamanho não fizer sentido em banco;
- a origem puder ser upload ou mídia de mensagem.

## Tooling de dados

- `Knex` administra migrations do PostgreSQL.
- `Prisma` acessa os dados no runtime para ambos os esquemas, cada um com seu datasource.
- O `MongoDB` não recebe migrations via `Knex`.

## Relação entre core e WhatsApp

A relação entre core e WhatsApp deve ser feita por referências explícitas:

- `core_contact_id`
- `core_user_id`
- `core_registration_id`
- `core_enrollment_id`

No Mongo, essas referências são ponte para o core, não substituto dele.
