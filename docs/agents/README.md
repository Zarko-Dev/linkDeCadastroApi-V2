# API V2 Agent System

## Objetivo

Organizar a construção da API V2 por agentes especializados, com fronteiras claras entre core, chat, mídia, plataforma e qualidade.

## Agentes ativos

- `api-architecture-agent.md`
- `api-contract-agent.md`
- `api-core-agent.md`
- `api-chat-agent.md`
- `api-security-agent.md`
- `api-webhook-provider-agent.md`
- `api-platform-agent.md`
- `api-devops-agent.md`
- `api-orchestrator-agent.md`
- `api-identity-agent.md`
- `api-media-agent.md`
- `api-worker-agent.md`
- `api-quality-agent.md`

## Ordem recomendada

1. `api-orchestrator-agent`
2. `api-architecture-agent`
3. `api-contract-agent`
4. `api-platform-agent`
5. `api-identity-agent`
6. `api-core-agent`
7. `api-chat-agent`
8. `api-webhook-provider-agent`
9. `api-media-agent`
10. `api-worker-agent`
11. `api-devops-agent`
12. `api-security-agent`
13. `api-quality-agent`

## Regra principal

Nenhum agente da API pode quebrar a separação entre `PostgreSQL`, `MongoDB` e `S3` definida nas specs.
