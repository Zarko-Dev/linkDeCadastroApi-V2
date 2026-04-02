# API Contract Outline

## Objetivo

Dar uma forma inicial aos contratos públicos da V2.

## Core domains

### Auth

- `POST /v2/auth/register`
- `POST /v2/auth/login`
- `POST /v2/auth/refresh`
- `GET /v2/auth/me`

### Users

- `GET /v2/users/me`
- `PATCH /v2/users/me`
- `GET /v2/admin/users`
- `GET /v2/admin/users/:id`

### Courses

- `GET /v2/courses`
- `GET /v2/courses/:id`
- `GET /v2/courses/slug/:slug`
- `POST /v2/admin/courses`
- `PATCH /v2/admin/courses/:id`

### Events

- `GET /v2/events`
- `GET /v2/events/:id`
- `GET /v2/events/slug/:slug`
- `POST /v2/admin/events`
- `PATCH /v2/admin/events/:id`

### Registrations

- `POST /v2/registrations`
- `GET /v2/admin/registrations`
- `GET /v2/admin/events/:eventId/registrations`

### Media

- `POST /v2/media/presign`
- `POST /v2/media/complete`

## Chat domains

### Channels

- `GET /v2/chat/channels`
- `POST /v2/chat/channels`
- `POST /v2/chat/channels/:id/connect`
- `POST /v2/chat/channels/:id/disconnect`

### Conversations

- `GET /v2/chat/conversations`
- `GET /v2/chat/conversations/:id`
- `POST /v2/chat/conversations/:id/assign`
- `POST /v2/chat/conversations/:id/transfer`
- `POST /v2/chat/conversations/:id/archive`

### Messages

- `GET /v2/chat/conversations/:id/messages`
- `POST /v2/chat/messages/send-text`
- `POST /v2/chat/messages/send-media`

### Campaigns

- `POST /v2/chat/campaigns`
- `GET /v2/chat/campaigns`
- `GET /v2/chat/campaigns/:id`

## Agents domains

- `GET /v2/admin/agents`
- `POST /v2/admin/agents`
- `PATCH /v2/admin/agents/:id`
- `GET /v2/admin/agents/routes/:conversationId`
- `PUT /v2/admin/agents/routes/:conversationId`

## Eventos assíncronos esperados

- `registration.created`
- `enrollment.created`
- `chat.message.received`
- `chat.message.sent`
- `chat.campaign.requested`
- `media.upload.completed`
- `agent.route.changed`
