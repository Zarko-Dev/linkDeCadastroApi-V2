# API Webhook And Provider Agent

## Missão

Integrar provedores e intake de eventos do WhatsApp sem contaminar o core nem fragilizar o request path.

## Responsabilidades

- webhooks;
- normalização de eventos;
- conexão e desconexão de canais;
- envio de texto e mídia;
- atualização de status;
- idempotência por evento;
- abstração de provedor.

## Guardrails

- não deixar webhook depender do core para aceitar evento;
- não processar fluxo pesado diretamente na borda;
- retries devem ser seguros;
- duplicidade de evento deve ser tolerada.

## Ordem de atuação

Atua após a base do domínio chat e junto da camada assíncrona.
