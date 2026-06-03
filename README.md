# Aplicativo Controle de Gastos

Aplicativo mobile em React Native (Expo) para cadastro e listagem de gastos
com persistencia local em SQLite.

## Requisitos

- Node.js 18+
- npm
- Expo Go no celular (Android/iOS) para testes locais

## Como executar

```bash
cd app
npm install
npm run android
```

No Android:

1. Abra o Expo Go.
2. Escaneie o QR code gerado no terminal.

## Estrutura de pastas

```text
app/
└── src/
    ├── screens/
    ├── components/
    ├── database/
    ├── navigation/
    ├── styles/
    └── assets/
```

## Observacoes

- A persistencia principal usa SQLite nos dispositivos moveis.
- No web, os dados sao salvos em `localStorage` apenas para demonstracao.
