---
slug: "integracoes-iilex"
title: "Cadastro automático de processos judiciais em sistema jurídico"
summary: "Integração em NestJS que recebe os campos extraídos por IA de cada petição inicial e cadastra processo, partes, advogados, pedidos, agenda e histórico no sistema de gestão jurídica Iilex, com um orquestrador BullMQ para as pendências."
coverImage: ""
coverAlt: ""
projectType: "Integração backend"
outcome: "Tirou do jurídico a digitação diária de processos no Iilex e deixou cada cadastro rastreável por logs estruturados, com dados pessoais mascarados e auditoria criptografada."
role: "Desenvolvimento da API e do orquestrador, refatoração do código legado para Clean Architecture, migração de Oracle para PostgreSQL e estrutura de logs e testes"
stack: ["NestJS", "TypeScript", "TypeORM", "PostgreSQL", "Oracle", "BullMQ", "Redis", "Jest", "Docker"]
context: "O jurídico de um grupo financeiro recebia todo dia citações e petições em que empresas do grupo eram parte, e cada uma precisava ser lida e cadastrada à mão no Iilex."
challenge: "Automatizar um cadastro cheio de regras de negócio (réus fixos do grupo, justiça estadual ou trabalhista, funcionário ou terceiro, processos vinculados) sem gerar duplicidade e sem vazar dados pessoais nos logs."
links:
  - kind: repository
    label: "Repositório do projeto"
    href: "https://github.com/eedumarquess/integracoes-iilex"
---

Este projeto automatiza o caminho entre a chegada de um processo judicial e o cadastro dele no sistema de gestão jurídica. Os processos são capturados, uma IA extrai os campos principais da petição inicial e a API faz o cadastro completo no Iilex: processo, partes, advogados, pedidos, agenda, histórico e o PDF da inicial.

> É um projeto real de trabalho, publicado de forma anonimizada. O cliente aparece como "Acme", as empresas do grupo como "Empresa Alfa/Beta/Gama", e todos os dados de processos e pessoas no repositório são fictícios.

## Contexto

O cadastro manual era lento e sujeito a erro, e cada processo tinha detalhes que mudavam o que precisava ser preenchido. Uma empresa do grupo como ré exige um tratamento diferente de um réu qualquer. Processo trabalhista segue outro fluxo. Processos vinculados precisam apontar para o processo de origem. Errar qualquer um desses pontos significava retrabalho no sistema jurídico.

## Processo

A solução tem duas partes:

- **`iilex-api`**: API NestJS que valida o documento extraído, aplica as regras de cadastro e conversa com o Iilex por HTTP. Os módulos seguem o domínio: fluxo principal, cadastro de partes, citação, processos vinculados, agenda e operações no Iilex.
- **`iilex-orchestrator`**: microsserviço com filas BullMQ sobre Redis que consulta citações e processos vinculados pendentes e dispara o processamento na API.

Na API, o código legado foi refatorado módulo a módulo para Clean Architecture (`domain`, `application`, `infrastructure`, `modules`), com portas e adaptadores isolando o Iilex, o banco e o sistema de arquivos. Cada etapa da refatoração ganhou um *change request* documentado. Com isso, regras como a identificação de réus fixos por palavra-chave (normalizando acentos e espaços) e a classificação entre funcionário e terceiro viraram classes puras, testadas sem infraestrutura.

Outros pontos do desenho:

- lock por processo, para não cadastrar duas vezes quando o mesmo documento chega repetido
- migração do banco de Oracle para PostgreSQL via TypeORM, com Docker para subir os dois localmente
- logs estruturados com correlation id por requisição, persistidos em banco
- sanitização de CPF, CNPJ, e-mail e telefone antes de qualquer log, e logs de auditoria criptografados, pensando na LGPD
- 50 suítes e 224 testes Jest, com CI no GitHub Actions (lint, testes e build)

## Resultado

O cadastro que antes era digitado passou a ser feito pela integração, e cada processo deixa um rastro consultável: dá para seguir um número de processo pelos logs, do recebimento até a resposta do Iilex. A refatoração tornou o código legado testável e preparou a troca de banco sem reescrever as regras de negócio.
