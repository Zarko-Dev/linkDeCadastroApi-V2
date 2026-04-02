# API V2 Master Spec

## Status

Draft aprovado para implementação.

## Objetivo

Criar a API V2 do Link de Cadastro com separação explícita entre:

- `core transacional do produto`;
- `domínio de chat e WhatsApp`;
- `mídia e arquivos`;
- `agentes e IA`;
- `processamento assíncrono`.

## Problema que estamos resolvendo

No backend atual, múltiplas responsabilidades vivem na mesma aplicação e compartilham os mesmos recursos de execução:

- auth;
- cursos;
- eventos;
- inscrições;
- chat;
- WhatsApp;
- IA;
- uploads;
- agentes.

Isso torna difícil:

- escalar o que mais cresce;
- proteger o core;
- testar fronteiras de domínio;
- evoluir o sistema sem regressões sistêmicas.

## Decisão arquitetural da V2

### Persistência

- `PostgreSQL` será o banco oficial do core.
- `MongoDB` será exclusivo do domínio WhatsApp.
- `S3` será o storage padrão de mídia.
- `Knex` será a camada de migrations do PostgreSQL.
- `Prisma` será o ORM da aplicação.

### Organização de serviços

Inicialmente, podemos começar com uma `API V2` única, mas com fronteiras internas obrigatórias:

- `identity`
- `users`
- `courses`
- `events`
- `registrations`
- `crm`
- `notifications`
- `media`
- `chat`
- `agents`
- `integration`

### Assíncrono

Toda operação abaixo deve ser projetada como elegível para fila:

- envio de campanha;
- processamento de webhook;
- persistência em lote de mensagens;
- notificações;
- geração de mídia;
- sincronização entre domínios;
- enriquecimento por IA.

## Arquitetura alvo

```mermaid
flowchart TB
    FE["Frontend V2"] --> BFF["API V2 / BFF"]

    BFF --> CORE["Core Modules"]
    BFF --> CHAT["Chat Modules"]
    BFF --> MEDIA["Media Modules"]
    BFF --> AGENTS["Agents / AI Modules"]

    CORE --> PG["PostgreSQL"]
    CHAT --> MG["MongoDB"]
    MEDIA --> S3["S3"]
    AGENTS --> PG
    AGENTS --> MG

    CORE --> BUS["Queue / Event Bus"]
    CHAT --> BUS
    MEDIA --> BUS
    AGENTS --> BUS

    BUS --> WK["Workers"]
```

## Regra principal de desenho

O domínio de WhatsApp não deve impor sua forma de armazenamento ou processamento ao core do produto.

## Regra principal de execução

Se uma operação puder degradar login, admin, cursos ou inscrições quando o volume de mensagens subir, ela deve sair do request path e ir para fila/worker.
