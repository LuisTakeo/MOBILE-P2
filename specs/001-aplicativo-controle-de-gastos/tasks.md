# Tasks: Aplicativo Controle de Gastos

**Input**: Design documents from `/specs/001-aplicativo-controle-de-gastos/`

**Prerequisites**: plan.md (required), spec.md (required for user stories)

**Tests**: No automated tests requested for this delivery.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [ ] T001 Create project structure under `src/` per plan (screens, components, database, navigation, styles, assets)
- [ ] T002 Initialize React Native project and ensure entry point uses `src/` structure (App.js -> navigation)
- [ ] T003 [P] Install dependencies for navigation and SQLite (React Navigation Stack + SQLite library)
- [ ] T004 [P] Create base style tokens in src/styles/styles.js (colors, spacing, text sizes)

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

- [ ] T005 Implement SQLite setup and table creation in src/database/database.js
- [ ] T006 Implement SQLite helpers in src/database/database.js (insertExpense, listExpenses)
- [ ] T007 Wire root app to routes in src/navigation/routes.js and export NavigationContainer

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - Visualizar gastos cadastrados (Priority: P1) 🎯 MVP

**Goal**: Listar gastos persistidos em SQLite com layout organizado

**Independent Test**: Abrir o app e ver uma lista com descricao, categoria, valor e data

### Implementation for User Story 1

- [ ] T008 [P] Create ExpenseItem component in src/components/ExpenseItem.js to render expense fields
- [ ] T009 [US1] Implement HomeScreen layout in src/screens/HomeScreen.js (FlatList + empty state)
- [ ] T010 [US1] Load expenses from SQLite on screen focus in src/screens/HomeScreen.js

**Checkpoint**: User Story 1 functional and list renders from local DB

---

## Phase 4: User Story 2 - Cadastrar novo gasto (Priority: P2)

**Goal**: Permitir cadastro com validacao e salvamento em SQLite

**Independent Test**: Preencher formulario, salvar e ver o item na lista ao retornar

### Implementation for User Story 2

- [ ] T011 [US2] Build form UI in src/screens/AddExpenseScreen.js (TextInput, buttons)
- [ ] T012 [US2] Implement validation and error messaging in src/screens/AddExpenseScreen.js
- [ ] T013 [US2] Insert expense via SQLite and navigate back on success in src/screens/AddExpenseScreen.js

**Checkpoint**: User Story 2 saves and returns to list

---

## Phase 5: User Story 3 - Navegar entre telas (Priority: P3)

**Goal**: Navegacao com Stack Navigator e toolbar configurada

**Independent Test**: Botao "Novo Gasto" abre cadastro e retorno ocorre apos salvar

### Implementation for User Story 3

- [ ] T014 [US3] Configure Stack Navigator and titles in src/navigation/routes.js
- [ ] T015 [US3] Add header action on HomeScreen to open AddExpenseScreen

**Checkpoint**: Navegacao completa entre telas

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Quality and usability improvements

- [ ] T016 [P] Review spacing, colors, and typography in src/styles/styles.js and screen styles
- [ ] T017 [P] Manual test flows: empty list, invalid form, successful save, reopen app loads data
