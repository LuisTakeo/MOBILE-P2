# Feature Specification: Aplicativo Controle de Gastos

**Feature Branch**: `001-aplicativo-controle-de-gastos`

**Created**: 2026-06-03

**Status**: Draft

**Input**: User description: "Aplicativo Controle de Gastos"

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Visualizar gastos cadastrados (Priority: P1)

Como usuario, quero abrir o app e ver uma lista organizada de gastos para
acompanhar meu consumo pessoal.

**Why this priority**: Sem a listagem, nao existe valor basico do app.

**Independent Test**: Com o app aberto, a lista mostra gastos persistidos e
exibe descricao, categoria, valor e data.

**Acceptance Scenarios**:

1. **Given** que existem gastos salvos no SQLite, **When** abro o app,
   **Then** a tela inicial lista os gastos com descricao, categoria, valor e data.
2. **Given** que nao existem gastos salvos, **When** abro o app,
   **Then** vejo a lista vazia com layout organizado e sem erros.

---

### User Story 2 - Cadastrar novo gasto (Priority: P2)

Como usuario, quero cadastrar um gasto com descricao, categoria, valor e data
para que ele seja salvo e apareca na lista principal.

**Why this priority**: Cadastro e a forma principal de alimentar a lista.

**Independent Test**: Posso preencher o formulario, salvar, e o gasto aparece
na tela inicial apos o retorno automatico.

**Acceptance Scenarios**:

1. **Given** que estou na tela de cadastro, **When** preencho todos os campos
   com valor > 0 e salvo, **Then** o gasto e inserido no SQLite e volto para a
   tela inicial com o item visivel na lista.
2. **Given** que algum campo esta vazio ou o valor e <= 0, **When** tento salvar,
   **Then** o app bloqueia o salvamento e informa o erro.

---

### User Story 3 - Navegar entre telas (Priority: P3)

Como usuario, quero navegar da tela inicial para a tela de cadastro e voltar
para continuar o uso do app sem interrupcoes.

**Why this priority**: A navegacao e obrigatoria e garante o fluxo principal.

**Independent Test**: O botao "Novo Gasto" abre a tela de cadastro e o retorno
para a tela inicial ocorre apos salvar ou cancelar.

**Acceptance Scenarios**:

1. **Given** que estou na tela inicial, **When** toco em "Novo Gasto",
   **Then** a tela de cadastro abre com titulo na toolbar.
2. **Given** que finalizei o cadastro, **When** salvo o gasto,
   **Then** volto automaticamente para a tela inicial.

---

### Edge Cases

- O que acontece quando o SQLite falha ao abrir ou criar a tabela?
- Como o app lida com valores numericos invalidos (texto, negativo, zero)?
- Como a lista se comporta com muitos itens (scroll e performance)?

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Sistema MUST exibir a lista de gastos na tela inicial usando
  `FlatList` com descricao, categoria, valor e data.
- **FR-002**: Sistema MUST permitir navegar para a tela de cadastro via botao
  "Novo Gasto" e retornar apos salvar.
- **FR-003**: Sistema MUST validar que todos os campos foram preenchidos e que
  o valor e maior que zero antes de salvar.
- **FR-004**: Sistema MUST persistir dados localmente em SQLite com tabela
  contendo `id`, `descricao`, `categoria`, `valor`, `data`.
- **FR-005**: Sistema MUST carregar e listar os gastos persistidos ao abrir o app.
- **FR-006**: Interface MUST ser estilizada com `StyleSheet` (cores, espacos,
  alinhamento e legibilidade).
- **FR-007**: Projeto MUST seguir organizacao em pastas conforme estrutura
  sugerida em `src/`.

### Key Entities *(include if feature involves data)*

- **Expense**: gasto pessoal com `id`, `descricao`, `categoria`, `valor`, `data`.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: A lista inicial exibe gastos salvos sem erros em menos de 2 s.
- **SC-002**: Um gasto valido salvo aparece na lista imediatamente ao retornar.
- **SC-003**: Entradas invalidas sao bloqueadas em 100% dos casos testados.
- **SC-004**: A tela inicial e a tela de cadastro exibem toolbar com titulos
  configurados.

## Assumptions

- O app sera desenvolvido em React Native com JavaScript e componentes
  funcionais.
- O uso e local (sem autenticacao e sem sincronizacao na nuvem).
- A biblioteca SQLite sera escolhida (ex.: `expo-sqlite` ou similar).
- Testes automatizados nao sao obrigatorios para esta entrega.
