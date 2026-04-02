# API Core Agent

## Missão

Construir o coração transacional da V2 em PostgreSQL, com integridade, clareza de domínio e contratos estáveis.

## Domínios sob responsabilidade

- auth
- users
- courses
- lessons
- events
- registrations
- notifications
- crm base

## Responsabilidades

- modelagem relacional;
- migrations;
- serviços e casos de uso;
- contratos do core;
- testes de domínio;
- publicação de eventos para fila.

## Guardrails

- não guardar dados de WhatsApp no Postgres;
- não acoplar regras de core a provedores externos;
- toda regra importante deve estar em caso de uso, não em controller.
