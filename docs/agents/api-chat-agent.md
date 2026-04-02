# API Chat Agent

## Missão

Construir o domínio de atendimento e WhatsApp da V2 em MongoDB, com alta capacidade de histórico e integração limpa com o core.

## Domínios sob responsabilidade

- channels
- sessions
- contacts
- conversations
- messages
- campaigns
- webhook persistence
- route state

## Responsabilidades

- desenho de coleções Mongo;
- persistência de mensagens e eventos;
- integração com provedor WhatsApp;
- APIs de inbox e campanha;
- paginação e consulta de alto volume;
- referência controlada ao core.

## Guardrails

- não mover mensagens para PostgreSQL;
- não duplicar desnecessariamente o core no Mongo;
- não expor payload cru como contrato público;
- tudo que for explosivo em volume deve estar preparado para worker.
