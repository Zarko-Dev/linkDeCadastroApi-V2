# Chat Mongo Schema Plan

## Decisao

O `MongoDB` da V2 fica dedicado ao dominio de WhatsApp e operacao de conversa.

Nada de formularios, agenda, agentes de negocio ou automacoes do core deve ser salvo aqui como fonte principal.

## Colecoes principais

- `whatsapp_workspaces`
- `whatsapp_channels`
- `whatsapp_contacts`
- `whatsapp_conversations`
- `whatsapp_messages`
- `whatsapp_message_events`
- `whatsapp_webhook_events`
- `whatsapp_campaigns`
- `whatsapp_campaign_recipients`

## O que cada bloco cobre

### Workspace

Organiza o dominio do chat por espaco operacional.

### Channels

Guarda conexao com provider:
- Evolution
- Baileys
- Cloud API

### Contacts

Representa o contato do WhatsApp e pode guardar referencia ao core por:
- `coreUserId`
- `coreCrmContactPipelineId`

### Conversations

Representa a inbox operacional:
- status
- prioridade
- responsavel
- tags
- ultima atividade
- contagem de nao lidas

### Messages

Historico massivo do chat:
- direcao
- tipo
- status
- body
- midia
- payload bruto
- referencias a agente e automacao

### Message Events

Rastreia eventos de entrega e leitura sem inflar o documento principal.

### Webhook Events

Guarda payload bruto de entrada, status de processamento e falha.

### Campaigns

Guarda campanhas, audiencia e progresso de disparo.

### Campaign Recipients

Permite rastrear envio por destinatario:
- queued
- sent
- delivered
- read
- failed

## Relacao com o PostgreSQL core

O `MongoDB` nao substitui o core.

Ele pode guardar referencias string para:
- usuario do core
- pipeline do CRM
- agente
- automation run

Mas o sistema principal continua no `PostgreSQL`.

## Beneficio

Essa divisao deixa:
- `PostgreSQL` livre para o core transacional
- `MongoDB` pronto para alto volume de mensagens, webhooks e historico operacional
