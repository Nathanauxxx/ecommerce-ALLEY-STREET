# Arquitetura MVC - Alley Street E-commerce

## 📋 Estrutura MVC Implementada

```
frontend/frontEnd-ANGULARJS/app/
├── models/                      # MODEL - Tipos e contratos de dados
│   └── product.model.ts
│
├── state/                       # MODEL (UI State) - NgRx (Store/Effects)
│   └── products/
│       ├── products.actions.ts
│       ├── products.reducer.ts
│       ├── products.selectors.ts
│       └── products.effects.ts
│
├── components/                  # VIEW - Templates/Styles + View Adapter (component.ts)
│   ├── header/
│   ├── footer/
│   └── product-card/
│
├── pages/                       # VIEW - Páginas (lazy)
│   ├── home/
│   └── products/
│
├── controllers/                 # CONTROLLER - Lógica de UI (filtros, ordenação, rotas)
│   ├── home.controller.ts
│   ├── products.controller.ts
│   └── header.controller.ts
│
├── services/                    # SERVICE - Fonte de dados (mock/local hoje)
│   └── product.service.ts
│
├── core/                        # Infra Angular (providers do CoreModule)
└── shared/                      # SharedModule (componentes + módulos comuns)
```

## 🔄 Fluxo MVC

```
USER ACTION
    ↓
[VIEW] home.component.html
  - Usuário clica em botão
    ↓
[VIEW ADAPTER] home.component.ts
  - Captura evento: nextBanner()
  - Delega para Controller
    ↓
[CONTROLLER] home.controller.ts
  - Processa lógica: getNextBannerIndex()
  - Retorna novo índice
    ↓
[VIEW ADAPTER] home.component.ts
  - Atualiza propriedade: currentBanner
    ↓
[VIEW] home.component.html
  - Angular renderiza mudança automaticamente
```

## 📦 Responsabilidades

### MODEL (Modelos)
- ✅ Define estrutura de dados
- ✅ Interfaces TypeScript
- ❌ SEM lógica de negócio
- ❌ SEM acesso a banco de dados

### VIEW (Visualização)
- ✅ Templates HTML
- ✅ Estilos CSS
- ✅ Exibe dados recebidos
- ❌ SEM lógica de negócio
- ❌ SEM acesso direto aos dados

### CONTROLLER (Controlador)
- ✅ Lógica de UI (filtros, ordenação, validações, helpers)
- ✅ Pode depender de `services/` para obter dados (ex.: `ProductsController` usa `ProductService`)
- ✅ Mantém a View (HTML/CSS) “burra” e o Component “fino”
- ❌ Sem manipulação direta de DOM

### VIEW ADAPTER (Component .ts)
- ✅ Ponte entre View e Controller
- ✅ Captura eventos da View
- ✅ Chama métodos do Controller
- ✅ Atualiza propriedades para a View
- ❌ Lógica MÍNIMA (apenas delegação)

### SERVICE (Serviço)
- ✅ Acesso a dados (API, Mock, LocalStorage)
- ✅ Injetável via DI (neste projeto é provido via `CoreModule`)
- ✅ CRUD operations
- ❌ SEM lógica de apresentação

## 🎯 Exemplo Prático

### Antes (Sem MVC):
```typescript
// home.component.ts - TUDO junto
export class HomeComponent {
  products: Product[] = [];
  
  ngOnInit() {
    // Lógica + Dados misturados
    this.products = this.productService.getAllProducts().slice(0, 4);
  }
  
  nextBanner() {
    // Lógica no Component
    this.currentBanner = (this.currentBanner + 1) % this.banners.length;
  }
}
```

### Depois (Com MVC):
```typescript
// CONTROLLER - Lógica isolada
export class HomeController {
  getNextBannerIndex(current: number, total: number): number {
    return (current + 1) % total;
  }
}

// COMPONENT - Apenas delegação
export class HomeComponent {
  constructor(private controller: HomeController) {}
  
  nextBanner() {
    this.currentBanner = this.controller.getNextBannerIndex(
      this.currentBanner, 
      this.banners.length
    );
  }
}
```

## ✅ Vantagens da Refatoração

1. **Separação de Responsabilidades** - Cada camada tem papel claro
2. **Testabilidade** - Controllers testáveis sem depender do Angular
3. **Reutilização** - Lógica pode ser usada em múltiplos components
4. **Manutenibilidade** - Fácil localizar e modificar código
5. **Escalabilidade** - Adicionar features sem bagunçar código

## 🔧 Como Usar

### Criar novo Controller:
```typescript
@Injectable()
export class MeuController {
  constructor(private service: MeuService) {}
  
  minhaLogica() {
    // Lógica aqui
  }
}
```

### Usar no Component:
```typescript
export class MeuComponent {
  constructor(private controller: MeuController) {}
  
  onAction() {
    const resultado = this.controller.minhaLogica();
  }
}
```

---

Notas:
- Em telas com state (NgRx), o Component normalmente: (1) dispara action, (2) seleciona dados via selectors, (3) usa o Controller para transformar/filtrar/ordenar na UI.
