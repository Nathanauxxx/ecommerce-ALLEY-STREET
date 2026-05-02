import { Injectable } from '@angular/core';
import { Product } from '../models/product.model';

@Injectable()
export class ProductService {
    moveTeamShirtsToOutlet(): void {
      this.products = this.products.map(p => {
        if (p.category === 'novidades' && p.name.startsWith('Camiseta Time')) {
          return { ...p, category: 'outlet' };
        }
        return p;
      });
      this.persist();
    }
  // v2 = reset/clean slate (no default items)
  private static readonly STORAGE_KEY = 'alley-street.products.v2';

  private products: Product[];

  constructor() {
    // Adiciona as camisetas das imagens como produtos
    this.products = [
      {
        id: 1,
        name: 'Camiseta Chelsea Azul',
        category: 'outlet',
        price: 159.99,
        image: '/assets/camiseta-chelsea-azul.jpg',
        description: 'Camiseta azul do Chelsea FC.',
        colors: 1,
        badge: 'NOVO'
      },
      {
        id: 2,
        name: 'Camiseta Chelsea Preta',
        category: 'outlet',
        price: 159.99,
        image: '/assets/camiseta-chelsea-preta.jpg',
        description: 'Camiseta preta do Chelsea FC.',
        colors: 1,
        badge: 'NOVO'
      },
      {
        id: 3,
        name: 'Camiseta Japão',
        category: 'outlet',
        price: 159.99,
        image: '/assets/camiseta-japao.jpg',
        description: 'Camiseta personalizada do Japão.',
        colors: 1,
        badge: 'NOVO'
      },
      {
        id: 4,
        name: 'Camiseta Futebol Americano',
        category: 'outlet',
        price: 159.99,
        image: '/assets/camiseta-americano.jpg',
        description: 'Camiseta personalizada de futebol americano.',
        colors: 1,
        badge: 'NOVO'
      }
    ];
    this.persist();
  }

  private safeRead(): Product[] | null {
    try {
      if (typeof window === 'undefined' || !window.localStorage) {
        return null;
      }

      const raw = window.localStorage.getItem(ProductService.STORAGE_KEY);
      if (!raw) {
        return null;
      }

      const parsed = JSON.parse(raw) as unknown;
      if (!Array.isArray(parsed)) {
        return null;
      }

      return parsed as Product[];
    } catch {
      return null;
    }
  }

  private safeWrite(products: Product[]): void {
    try {
      if (typeof window === 'undefined' || !window.localStorage) {
        return;
      }

      window.localStorage.setItem(ProductService.STORAGE_KEY, JSON.stringify(products));
    } catch {
      // ignore storage failures (quota, privacy mode, etc.)
    }
  }

  private persist(): void {
    this.safeWrite(this.products);
  }

  getAllProducts(): Product[] {
    // Retorna apenas as camisetas da categoria outlet
    return this.products.filter(p => p.category === 'outlet');
  }

  getProductsByCategory(category: string): Product[] {
    return this.products.filter(p => 
      p.category.toLowerCase().includes(category.toLowerCase())
    );
  }

  getProductById(id: number): Product | undefined {
    return this.products.find(p => p.id === id);
  }

  searchProducts(query: string): Product[] {
    const searchTerm = query.toLowerCase();
    return this.products.filter(p => 
      p.name.toLowerCase().includes(searchTerm) ||
      p.category.toLowerCase().includes(searchTerm) ||
      p.description.toLowerCase().includes(searchTerm)
    );
  }

  addProduct(product: Omit<Product, 'id'>): Product {
    const nextId = this.products.reduce((max, p) => Math.max(max, p.id), 0) + 1;
    const created: Product = { ...product, id: nextId };
    this.products = [created, ...this.products];
    this.persist();
    return created;
  }

  updateProduct(updated: Product): boolean {
    const index = this.products.findIndex(p => p.id === updated.id);
    if (index === -1) {
      return false;
    }

    const next = [...this.products];
    next[index] = { ...updated };
    this.products = next;
    this.persist();
    return true;
  }

  deleteProduct(id: number): boolean {
    const next = this.products.filter(p => p.id !== id);
    if (next.length === this.products.length) {
      return false;
    }

    this.products = next;
    this.persist();
    return true;
  }
}
