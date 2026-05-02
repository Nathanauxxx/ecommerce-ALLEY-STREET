import { Inject, Injectable } from '@angular/core';
import { Product } from '../models/product.model';
import { ProductService } from '../services/product.service';

export interface ProductsDataSource {
  getAllProducts(): Product[];
  getProductsByCategory(category: string): Product[];
  getProductById(id: number): Product | undefined;
  searchProducts(query: string): Product[];
}

/**
 * CONTROLLER - Gerencia a lógica da página de Produtos
 * Responsável por filtros, ordenação e busca
 */
@Injectable()
export class ProductsController {
  
  constructor(
    @Inject(ProductService) private productService: ProductsDataSource
  ) { }

  /**
   * Carrega produtos baseado em query de busca
   */
  loadProducts(searchQuery?: string): Product[] {
    if (searchQuery) {
      return this.productService.searchProducts(searchQuery);
    }
    return this.productService.getAllProducts();
  }

  /**
   * Filtra uma lista já carregada no state (NgRx) por query.
   */
  filterBySearch(products: Product[], searchQuery?: string): Product[] {
    if (!searchQuery || !searchQuery.trim()) {
      return products;
    }

    const term = searchQuery.toLowerCase();
    return products.filter(p =>
      p.name.toLowerCase().includes(term) ||
      p.category.toLowerCase().includes(term) ||
      p.description.toLowerCase().includes(term)
    );
  }

  /**
   * Aplica ordenação aos produtos
   */
  sortProducts(products: Product[], sortBy: string): Product[] {
    const sorted = [...products];
    
    switch (sortBy) {
      case 'price-low':
        return sorted.sort((a, b) => a.price - b.price);
      
      case 'price-high':
        return sorted.sort((a, b) => b.price - a.price);
      
      case 'name-asc':
        return sorted.sort((a, b) => a.name.localeCompare(b.name));
      
      case 'name-desc':
        return sorted.sort((a, b) => b.name.localeCompare(a.name));

      case 'name':
        return sorted.sort((a, b) => a.name.localeCompare(b.name));
      
      case 'featured':
      default:
        return sorted;
    }
  }

  /**
   * Filtra produtos por categoria
   */
  filterByCategory(products: Product[], categories: string[]): Product[] {
    if (!categories || categories.length === 0) {
      return products;
    }
    return products.filter(p => categories.includes(p.category));
  }

  /**
   * Filtra produtos por faixa de preço
   */
  filterByPrice(products: Product[], minPrice: number, maxPrice: number): Product[] {
    return products.filter(p => p.price >= minPrice && p.price <= maxPrice);
  }

  /**
   * Aplica todos os filtros aos produtos
   */
  applyFilters(
    products: Product[], 
    filters: {
      category?: string[];
      priceRange?: { min: number; max: number };
    }
  ): Product[] {
    let filtered = [...products];

    if (filters.category && filters.category.length > 0) {
      filtered = this.filterByCategory(filtered, filters.category);
    }

    if (filters.priceRange) {
      filtered = this.filterByPrice(
        filtered, 
        filters.priceRange.min, 
        filters.priceRange.max
      );
    }

    return filtered;
  }

  /**
   * Retorna categorias disponíveis para filtro
   */
  getAvailableCategories(): string[] {
    const products = this.productService.getAllProducts();
    const categories = products.map(p => p.category);
    return [...new Set(categories)];
  }

  /**
   * Calcula estatísticas dos produtos filtrados
   */
  getProductStats(products: Product[]) {
    if (products.length === 0) {
      return { count: 0, minPrice: 0, maxPrice: 0, avgPrice: 0 };
    }

    const prices = products.map(p => p.price);
    return {
      count: products.length,
      minPrice: Math.min(...prices),
      maxPrice: Math.max(...prices),
      avgPrice: prices.reduce((a, b) => a + b, 0) / prices.length
    };
  }
}
