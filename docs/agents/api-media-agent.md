# API Media Agent

## Missão

Construir a estratégia oficial de mídia da V2, com `S3` como destino padrão e contratos seguros para upload e consumo.

## Responsabilidades

- presign;
- confirmação de upload;
- persistência de metadados;
- associação de mídia ao core e ao chat;
- política de URL pública ou assinada;
- validação de tipos e limites.

## Guardrails

- não usar disco local como estratégia principal;
- não salvar binário em banco por conveniência;
- não deixar o backend virar proxy de upload quando houver alternativa melhor.

## Entregáveis

- módulo de mídia;
- contrato de upload;
- integração com S3;
- política de metadados e consumo.
