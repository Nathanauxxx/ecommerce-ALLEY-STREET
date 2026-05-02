import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import { Product } from '../../models/product.model';
import { ProductsController } from '../../controllers/products.controller';
import { Store } from '@ngrx/store';
import { DestroyRef, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { loadProducts } from '../../state/products/products.actions';
import { selectAllProducts } from '../../state/products/products.selectors';
import { filter } from 'rxjs/operators';

/**
 * VIEW COMPONENT - Products Page
 * Responsável apenas por exibir dados e capturar eventos
 * Toda lógica é delegada ao ProductsController (MVC Pattern)
 */
@Component({
  selector: 'app-products',
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.css']
})
export class ProductsComponent implements OnInit {
  // VIEW DATA
  products: Product[] = [];
  private allProducts: Product[] = [];
  filteredProducts: Product[] = [];
  searchQuery: string = '';
  private explicitQuery: string = '';
  private pathQuery: string = '';
  contextLabel: string = '';
  sortBy: string = 'featured';
  showFilters: boolean = false;

  filters = {
    category: [] as string[],
    priceRange: { min: 0, max: 1000 }
  };

  constructor(
    private productsController: ProductsController,
    private route: ActivatedRoute,
    private router: Router,
    private store: Store
  ) { }

  private readonly destroyRef = inject(DestroyRef);

  ngOnInit(): void {
    this.store.dispatch(loadProducts());

    // When user navigates via header mega-menu (e.g. /calcados/homem/tenis),
    // there might be no ?q=. In that case we derive a query from the URL path.
    this.updatePathQueryFromRouterUrl();
    this.refreshEffectiveQuery();

    this.router.events
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        filter((ev): ev is NavigationEnd => ev instanceof NavigationEnd)
      )
      .subscribe(() => {
        this.updatePathQueryFromRouterUrl();
        this.refreshEffectiveQuery();
        this.refreshView();
      });

    this.route.queryParams
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(params => {
        this.explicitQuery = params['q'] || '';
        this.refreshEffectiveQuery();
        this.refreshView();
      });

    this.store
      .select(selectAllProducts)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(items => {
        this.allProducts = items;
        this.refreshView();
      });
  }

  private updatePathQueryFromRouterUrl(): void {
    const pathOnly = (this.router.url || '').split('?')[0] || '';
    const segments = pathOnly
      .split('/')
      .map(s => s.trim())
      .filter(Boolean);

    // Ignore the generic products route; it should be controlled via ?q=
    const filteredSegments = segments.filter(s => s.toLowerCase() !== 'produtos');
    this.pathQuery = filteredSegments.join(' ');

    this.contextLabel = filteredSegments.map(s => this.slugToLabel(s)).join(' > ');
  }

  private slugToLabel(slug: string): string {
    const s = (slug || '').toLowerCase();
    const map: Record<string, string> = {
      calcados: 'CALÇADOS',
      homem: 'HOMEM',
      mulher: 'MULHER',
      infantil: 'INFANTIL',
      outlet: 'OUTLET',
      novidades: 'NOVIDADES',
      tenis: 'TÊNIS',
      todos: 'VER TODOS',
      fashion: 'FASHION',
      corrida: 'CORRIDA',
      academia: 'ACADEMIA E TREINO',
      outdoor: 'OUTDOOR',
      chuteiras: 'CHUTEIRAS',
      basquete: 'BASQUETE',
      skate: 'SKATE',
      chinelos: 'CHINELOS E SANDÁLIAS',
      sandalias: 'SANDÁLIAS',
      originals: 'ORIGINALS',
      confortavel: 'CONFORTÁVEL',
      meias: 'MEIAS',
      plataforma: 'PLATAFORMA',
      esportes: 'ESPORTES',
      colecoes: 'COLEÇÕES',
      infalivel: 'INFALÍVEL',
      'mundo-alley-street': 'MUNDO ALLEY STREET',
      superstar: 'SUPERSTAR',
      samba: 'SAMBA',
      gazelle: 'GAZELLE',
      spezial: 'SPEZIAL',
      sl72: 'SL72',
      forum: 'FORUM',
      'stan-smith': 'STAN SMITH',
      adizero: 'ADIZERO',
      supernova: 'SUPERNOVA',
      ultraboost: 'ULTRABOOST',
      terrex: 'TERREX',
      adi2000: 'ADI2000',
      campus: 'CAMPUS',
      rivalry: 'RIVALRY',
      'tenis-branco': 'TÊNIS BRANCO',
      'tenis-preto': 'TÊNIS PRETO',
      'tenis-vermelho': 'TÊNIS VERMELHO',
      'tenis-plataforma': 'TÊNIS PLATAFORMA',
      'tenis-esportivo': 'TÊNIS ESPORTIVO',
      'tenis-caminhada': 'TÊNIS DE CAMINHADA'
    };

    if (map[s]) {
      return map[s];
    }

    // Fallback: turn slug into readable label
    return s
      .replace(/-/g, ' ')
      .trim()
      .toUpperCase();
  }

  private refreshEffectiveQuery(): void {
    this.searchQuery = (this.explicitQuery || this.pathQuery || '').trim();

    // For pure /produtos without ?q=, keep a friendly label.
    if (!this.contextLabel) {
      this.contextLabel = this.searchQuery ? `BUSCA: ${this.searchQuery.toUpperCase()}` : 'TODOS OS PRODUTOS';
    }
  }

  private refreshView(): void {
    this.products = this.productsController.filterBySearch(this.allProducts, this.searchQuery);
    this.applyFiltersAndSort();
  }

  /**
   * Carrega produtos através do Controller
   */
  loadProducts(): void {
    this.store.dispatch(loadProducts());
  }

  /**
   * Aplica filtros e ordenação
   */
  applyFiltersAndSort(): void {
    this.filteredProducts = this.productsController.applyFilters(this.products, this.filters);
    this.filteredProducts = this.productsController.sortProducts(
      this.filteredProducts, 
      this.sortBy
    );
  }

  /**
   * Handler de evento: Mudança de ordenação
   */
  onSortChange(): void {
    this.applyFiltersAndSort();
  }

  /**
   * Handler de evento: Aplicar filtros
   */
  applyFilters(): void {
    this.applyFiltersAndSort();
  }

  /**
   * Handler de evento: Toggle filtros mobile
   */
  toggleFilters(): void {
    this.showFilters = !this.showFilters;
  }

  /**
   * Handler de evento: Limpar filtros
   */
  clearFilters(): void {
    this.filters = {
      category: [],
      priceRange: { min: 0, max: 1000 }
    };
    this.applyFiltersAndSort();
  }
}
