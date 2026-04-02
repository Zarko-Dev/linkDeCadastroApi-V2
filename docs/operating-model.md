# V2 Operating Model

## Purpose

This document defines how the V2 team should execute the API side of the system.

## Governance Agents

- `api-architecture-agent`
- `api-security-agent`

This agent defines direction, scope, and guardrails.

## Execution Agents

- `api-bootstrap-agent`
- `api-core-domain-agent`
- `api-chat-domain-agent`
- `api-media-platform-agent`
- `api-queue-worker-agent`
- `api-agents-ai-agent`

## Execution Order

1. `api-architecture-agent`
2. `api-security-agent`
3. `api-bootstrap-agent`
4. `api-core-domain-agent`
5. `api-chat-domain-agent`
6. `api-media-platform-agent`
7. `api-queue-worker-agent`
8. `api-agents-ai-agent`

## Operating Rules

- Keep PostgreSQL for the core only.
- Keep MongoDB exclusive to WhatsApp.
- Keep S3 for binary assets.
- Keep heavy tasks off the request path.
- Keep AI and agents on top of stabilized domain boundaries.
- Keep security reviews active from phase zero.

## Agent Registry

| Agent | Mission |
| --- | --- |
| api-architecture-agent | define the backend direction and boundaries |
| api-security-agent | define baseline security, hardening, and risk controls |
| api-bootstrap-agent | create the foundation of the V2 API |
| api-core-domain-agent | implement the transacional core in PostgreSQL |
| api-chat-domain-agent | implement WhatsApp domain in MongoDB |
| api-media-platform-agent | handle media, uploads, and S3 |
| api-queue-worker-agent | own queue, workers, retries, and async processing |
| api-agents-ai-agent | own agent routing, AI, and conversation modes |
