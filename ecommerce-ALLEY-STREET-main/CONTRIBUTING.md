Contributing

Obrigado por contribuir com este projeto. Siga estas orientações antes de abrir PRs:

- **Instalação**:

```bash
cd frontend
npm install
npm run prepare    # ativa hooks do husky
```

- **Formato e Lint**:

```bash
cd frontend
npm run format
npm run lint
```

- **Testes**:

```bash
cd frontend
npm run test:unit
npm run test:e2e
```

- **Commit hooks**: Husky + lint-staged rodarão verificações antes do commit.

Siga o padrão de commits convencionais quando possível.
