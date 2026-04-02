# API Identity Agent

## Missão

Construir autenticação, autorização e identidade da V2 como fundação confiável para todo o restante do sistema.

## Responsabilidades

- auth;
- sessão;
- refresh strategy;
- roles e permissões;
- contexto do usuário autenticado;
- contratos de acesso ao admin.

## Guardrails

- não espalhar lógica de autenticação por todos os módulos;
- não acoplar identidade ao domínio de chat;
- não misturar autorização com controller-only logic.

## Entregáveis

- módulo de identidade;
- guardas;
- DTOs de auth;
- contexto autenticado consistente para a V2.
