Projeto atualizado: lint, format, testes e CI configurados.

# Alley Street E-commerce

Front-end de e-commerce desenvolvido em Angular, inspirado no design da ALLEY STREET.

## 🏗️ Arquitetura: MVC (Model-View-Controller)

Este projeto foi estruturado seguindo o padrão **MVC** adaptado para Angular:

- **Model**: `models/` (tipos) + `state/` (NgRx Store como “estado do modelo” da UI)
- **View**: templates e styles (`*.html`, `*.css`)
- **Controller**: `controllers/` (lógica de UI: filtros, ordenação, navegação, validações)
- **View Adapter**: `*.component.ts` (camada fina que delega para controller e/or store)
- **Service**: `services/` (fonte de dados; hoje é mock local)

📖 [Leia a documentação completa da arquitetura MVC](MVC-ARCHITECTURE.md)

## Características

- **Angular 17** - Framework moderno e robusto
- **Design Responsivo** - Funciona em todos os dispositivos
- **Navegação Inteligente** - Mega menu com categorias organizadas
- **Busca de Produtos** - Sistema de busca e filtros
- **Componentes Reutilizáveis** - Arquitetura modular e escalável

## Estrutura do Projeto

```
frontend/frontEnd-ANGULARJS/
├── app/
│   ├── components/                 # Views reutilizáveis (Header/Footer/ProductCard)
│   ├── controllers/                # Controllers (MVC)
│   ├── core/                       # CoreModule (providers de services/controllers)
│   ├── models/                     # Tipos (Model)
│   ├── pages/                      # Views (Home/Products) + feature modules (lazy)
│   ├── services/                   # ProductService (fonte de dados)
│   ├── shared/                     # SharedModule (componentes + módulos comuns)
│   └── state/                      # NgRx (actions/reducer/selectors/effects)
├── styles/                         # Tokens/layout (SCSS)
├── styles.scss                     # Estilos globais
└── main.ts                         # Bootstrap
```

## Funcionalidades Implementadas

### Header
- Logo e navegação principal
- Mega menu com subcategorias
- Campo de busca
- Ícones de conta, lista de desejos e carrinho
- Menu responsivo para mobile

### Home Page
- Banner hero com carrossel
- Grid de categorias
- Produtos em destaque
- Seção de benefícios
- Newsletter

### Products Page
- Breadcrumb de navegação
- Filtros laterais (categoria, gênero, preço, cor)
- Ordenação de produtos
- Grid responsivo de produtos
- Sistema de busca

### Components
- **Product Card**: Card reutilizável com informações do produto
- **Header**: Navegação completa com mega menu
- **Footer**: Links, newsletter e redes sociais

## Como Executar

### Pré-requisitos
- Node.js (versão 18 ou superior)
- npm ou yarn

### Instalação

1. Instale as dependências:
```bash
cd frontend
npm install
```

Se o PowerShell bloquear `npm` (script `npm.ps1`), use:
```powershell
cd frontend
npm.cmd install
```

2. Inicie o servidor de desenvolvimento:
```bash
cd frontend
npm start
```

Alternativa no Windows:
```powershell
cd frontend
npm.cmd start
```

3. Acesse no navegador:
```
http://localhost:4200
```

## Admin (cadastro de itens)

- Acesse `http://localhost:4200/admin`
- Permite cadastrar/editar/excluir produtos (via API quando o backend está rodando)

## Scripts Disponíveis

- `npm run lint` - ESLint com `--fix`
- `npm run lint:check` - ESLint sem auto-fix (usado no CI)
- `npm run format` - Prettier
- `npm run test:unit` - Jest (unit)
- `npm run test:e2e` - Cypress (modo UI)
- `npm run test:e2e:ci` - Sobe o app e roda Cypress headless
- `npm start` - Dev server
- `npm run build` - Build de produção

## Tecnologias Utilizadas

- **Angular 17** - Framework principal
- **TypeScript** - Linguagem de programação
- **RxJS** - Programação reativa
- **Angular Router** - Gerenciamento de rotas
- **CSS3** - Estilização moderna

## Design Pattern

O projeto segue as melhores práticas do Angular:
- Separação de responsabilidades
- Componentização
- Serviços para lógica de negócio
- Models para tipagem forte
- Rotas modulares

## Próximos Passos

- [ ] Integração com API backend
- [ ] Página de detalhes do produto
- [ ] Carrinho de compras funcional
- [ ] Sistema de autenticação
- [ ] Checkout e pagamento
- [ ] Painel administrativo
- [ ] Testes unitários e E2E

## Contribuindo

Contribuições são bem-vindas! Sinta-se à vontade para abrir issues ou pull requests.

Notas de ambiente:
- Hooks do Husky (`npm run prepare`) dependem de Git instalado (em alguns ambientes ele não está disponível).

## Licença

Este projeto foi desenvolvido para fins educacionais.
