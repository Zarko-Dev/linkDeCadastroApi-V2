# O -> N -> On Manifesto

## Proposito

Este manifesto define um principio de sustentabilidade para a `linkDeCadastroApi-V2`.

Ele orienta:

- arquitetura
- modelagem
- limites de dominio
- execucao dos agentes
- crescimento da plataforma

## O que significa

### O

`O` significa `origem`.

Toda decisao tecnica deve respeitar a origem do dominio:

- de onde nasce o comportamento
- qual modulo e responsavel
- qual banco e a fonte de verdade
- que fluxo de produto depende dessa decisao

### N

`N` significa `novo`.

Toda nova capacidade deve entrar com fronteira explicita:

- novo endpoint
- novo modulo
- novo worker
- nova integracao
- nova automacao
- nova tabela
- nova colecao

O novo nao entra por atalho. Ele entra com responsabilidade clara.

### On

`On` significa sistema ligado, operavel e sustentavel.

A V2 deve crescer sem virar gargalo, sem confundir dominios e sem degradar a capacidade de evolucao.

## Regras praticas

1. O core nao absorve o dominio de chat por conveniencia.
2. O dominio de WhatsApp nao invade o PostgreSQL do sistema principal.
3. Toda tabela nova precisa pertencer claramente a um dominio.
4. Toda integracao nova precisa de fronteira e contrato.
5. Automacoes e agentes devem ampliar o sistema sem contaminar o core transacional.
6. O backend deve crescer por responsabilidade, nao por acumulo.
7. Workers entram para sustentar escala, nao para esconder acoplamento ruim.
8. Toda evolucao precisa melhorar a condicao de o sistema continuar `On`.

## Aplicacao na V2

### Core

- PostgreSQL e a base do sistema principal
- usuarios, cursos, eventos, inscricoes, matriculas, notificacoes e CRM ficam no core

### Chat

- MongoDB e a base do dominio WhatsApp/chat
- mensagens, conversas, canais, payloads e auth state ficam fora do core relacional

### Midia

- S3 e a base de arquivos e anexos

### Plataforma

- agentes e automacoes devem operar sobre contratos claros
- integracoes como Instagram, Facebook, YouTube e Gmail devem entrar por modulos definidos

## Regra final

Sempre perguntar:

- qual a origem desse comportamento
- por que isso esta entrando como novo
- isso ajuda a plataforma a continuar ligada de forma sustentavel

Se a resposta nao estiver clara, a decisao ainda nao esta pronta.
