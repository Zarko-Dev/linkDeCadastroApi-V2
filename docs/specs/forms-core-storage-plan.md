# Forms Core Storage Plan

## Decisao

Os formularios dinamicos, submissoes, regras condicionais, catalogos de servicos, disponibilidade e agendamentos devem ficar no **PostgreSQL core**.

O `MongoDB` continua reservado para:
- conversas de WhatsApp
- mensagens
- payloads de webhook
- historico operacional de chat

## Motivo

Esse dominio precisa de:
- integridade com `users`, `events`, `crm_contact_pipelines` e `automations`
- consultas por periodo, origem, status, cliente e agenda
- rastreabilidade e auditoria
- relacao clara entre respostas, leads, eventos e agendamentos
- consistencia para disponibilidade e reserva de horario

## Estrategia

Usar PostgreSQL com abordagem hibrida:
- tabelas relacionais para o operacional
- `JSONB` para builder, campos dinamicos, regras e payload completo

## Relacional

- `forms`
- `form_publications`
- `form_submissions`
- `service_catalogs`
- `service_items`
- `availability_rules`
- `appointments`

## JSONB

- estrutura do builder
- secoes e campos
- validacoes
- opcoes de select
- regras condicionais
- roteamento do envio
- snapshot completo da submissao

## Casos

### Evento rural

Campos:
- nome
- CPF
- data de nascimento
- WhatsApp
- CEP
- estado
- cidade
- bairro
- tipo de participante

Condicao:
- se `tipo de participante = PRODUTOR`
- mostrar:
  - hectares de lamina dagua
  - quantidade de viveiros

### Barbearia ou clinica

Campos:
- nome
- WhatsApp
- servico
- horario

Necessita:
- catalogo de servicos
- agenda configuravel
- controle de slots e reservas

### Psicologia

Campos:
- nome
- WhatsApp
- email opcional
- motivo do atendimento
- disponibilidade

Mesmo motor do builder, sem novo subsistema.

## Recomendacao final

1. `PostgreSQL` como fonte de verdade dos formularios.
2. `JSONB` para flexibilidade do builder e das respostas.
3. Agenda e agendamento em relacional.
4. `MongoDB` fora desse dominio.
