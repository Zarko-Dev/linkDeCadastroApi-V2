# Implementation Roadmap

## Melhor caminho recomendado

O melhor caminho para construir a V2 não é reimplementar tudo de uma vez.

A sequência recomendada é:

1. fundação da API V2 com padrões, observabilidade e contratos;
2. implantação do core em PostgreSQL;
3. implantação do domínio WhatsApp em MongoDB;
4. ativação de `S3` e fluxo de upload desacoplado;
5. ativação de fila e workers;
6. agentes e IA por cima das fronteiras já estabilizadas.

## Fase 0 - Fundação

- bootstrap da API V2;
- configuração de ambiente;
- módulos base;
- healthcheck;
- autenticação;
- observabilidade;
- convenções de erro;
- versionamento de rota.

## Fase 1 - Core do sistema

- users;
- roles;
- courses;
- lessons;
- events;
- registrations;
- notifications;
- crm base.

Saída esperada:

- sistema principal rodando só com PostgreSQL;
- frontend V2 já consumindo contratos do core.

## Fase 2 - Chat e WhatsApp

- channels;
- contacts;
- conversations;
- messages;
- campaign requests;
- webhook intake;
- persistência em MongoDB.

Saída esperada:

- domínio WhatsApp isolado do core;
- inbox funcional;
- mensagens persistidas fora do banco principal.

## Fase 3 - Media

- upload assinado;
- persistência de metadados;
- política de mídia por domínio;
- leitura segura via `S3`.

## Fase 4 - Workers

- worker de webhook;
- worker de campanha;
- worker de notificação;
- worker de mídia;
- worker de sincronização.

## Fase 5 - Agents e IA

- cadastro de agentes;
- roteamento por conversa;
- modos `HUMAN`, `COPILOT`, `AUTONOMOUS`;
- insights;
- memória operacional.

## Critério de sucesso

Ao final da V2 inicial:

- o core não depende da carga do WhatsApp;
- o WhatsApp não polui o banco principal;
- mídia não passa por fluxos frágeis;
- long-running jobs não bloqueiam request crítico.
