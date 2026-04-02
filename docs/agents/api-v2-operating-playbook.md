# API V2 Operating Playbook

## Objetivo

Padronizar a execução da API V2 com agentes operacionais claros, trabalhando em paralelo sem quebrar as fronteiras de domínio.

## Agentes base já existentes

- `API Architecture Agent`
- `API Core Agent`
- `API Chat Agent`
- `API Platform Agent`

## Agentes operacionais adicionais

### 1. API Contract Agent

Missão:
- fechar contratos públicos antes da implementação.

Responsabilidade:
- rotas públicas;
- DTOs;
- paginação;
- payloads;
- códigos de erro;
- versionamento de API.

Guardrails:
- não embutir regra de negócio;
- não depender de entidade interna;
- todo contrato precisa ser estável.

### 2. Core Domain Agent

Missão:
- construir o núcleo transacional da V2 em PostgreSQL.

Responsabilidade:
- auth;
- users;
- courses;
- lessons;
- events;
- registrations;
- notifications;
- CRM base.

Guardrails:
- nada de WhatsApp no core;
- nada de mídia no core;
- regra importante vive em use case ou service.

### 3. Chat Persistence Agent

Missão:
- modelar o domínio de WhatsApp em MongoDB.

Responsabilidade:
- channels;
- sessions;
- contacts;
- conversations;
- messages;
- route state;
- histórico operacional.

Guardrails:
- nada do core no Mongo;
- contrato público não pode depender de payload bruto;
- volume alto deve ser esperado desde o início.

### 4. Webhook & Provider Agent

Missão:
- integrar Evolution, Baileys e intake de webhooks sem acoplar o core.

Responsabilidade:
- normalização de eventos;
- conexão e desconexão;
- envio de texto e mídia;
- atualização de status;
- idempotência de mensagens e eventos.

Guardrails:
- request path não pode ficar preso em operação lenta;
- duplicidade de webhook deve ser tratada;
- retries precisam ser seguros.

### 5. Worker & Queue Agent

Missão:
- retirar do caminho síncrono tudo que puder virar gargalo.

Responsabilidade:
- jobs de webhook;
- campanhas;
- mídia;
- notificações;
- sincronização;
- enriquecimento.

Guardrails:
- worker precisa ser idempotente;
- operação pesada não fica na API síncrona;
- todo job deve ter retry e observabilidade.

### 6. Platform, S3 & Release Agent

Missão:
- garantir fundação operacional saudável para a V2.

Responsabilidade:
- config;
- secrets;
- S3;
- healthchecks;
- observabilidade;
- rate limit;
- deploy;
- ambiente.

Guardrails:
- sem credencial hardcoded;
- upload não depende de disco local como regra principal;
- segurança e logs entram desde o começo.

## Ordem de atuação

1. `API Contract Agent`
2. `Core Domain Agent`
3. `Chat Persistence Agent`
4. `Webhook & Provider Agent`
5. `Worker & Queue Agent`
6. `Platform, S3 & Release Agent`

## Handoff entre agentes

### Contract -> Core

- contratos públicos aprovados;
- erros e paginação definidos;
- endpoints versionados.

### Core -> Chat

- core já expõe os identificadores necessários;
- vínculos com contato e cliente definidos;
- eventos de integração documentados.

### Chat -> Webhook

- coleções Mongo definidas;
- modelo de conversa e mensagem fechado;
- regras de idempotência acordadas.

### Webhook -> Worker

- eventos assíncronos definidos;
- jobs com payload mínimo;
- retries e DLQ planejados.

### Worker -> Platform

- processamento já previsto como assíncrono;
- pontos de S3, observabilidade e segurança mapeados.

## Critério de pronto

Uma fase da V2 só pode ser considerada pronta quando:

- os contratos daquela fase estiverem escritos;
- a implementação estiver alinhada ao banco certo;
- os guardrails forem respeitados;
- a integração com a próxima fase estiver clara;
- o fluxo puder ser testado de ponta a ponta.

## Princípio final

A V2 deve nascer separando domínio, armazenamento e execução.
Se um agente começar a misturar essas fronteiras, ele deve parar e realinhar antes de continuar.
