import { Injectable } from '@angular/core';
import { Product } from '../models/product.model';
import { ProductService } from '../services/product.service';

export interface HomeBanner {
  title: string;
  subtitle: string;
  cta: string;
  link: string;
}

export interface HomeCategoryCard {
  name: string;
  image: string;
  link: string;
}

/**
 * CONTROLLER - Gerencia a lógica da Home Page
 * Responsável por orquestrar a interação entre Model e View
 */
@Injectable()
export class HomeController {
  
  constructor(public productService: ProductService) { }

  /**
   * Obtém produtos em destaque para exibição na home
   */
  getFeaturedProducts(limit: number = 4): Product[] {
    return this.productService.getAllProducts().slice(0, limit);
  }

  /**
   * Retorna configurações dos banners do carrossel
   */
  getBanners(): HomeBanner[] {
    return [
      {
        title: 'OUTLET',
        subtitle: 'Até 50% OFF em produtos selecionados',
        cta: 'VER OFERTAS',
        link: '/outlet'
      }
    ];
  }

  /**
   * Retorna categorias principais da loja
   */
  getCategories(): HomeCategoryCard[] {
    return [
      { name: 'CALÇADOS', image: 'calcados', link: '/calcados' },
      { name: 'ROUPAS', image: 'roupas', link: '/produtos' },
      { name: 'ACESSÓRIOS', image: 'acessorios', link: '/produtos' },
      { name: 'OUTLET', image: 'outlet', link: '/outlet' }
    ];
  }

  /**
   * Calcula o próximo banner no carrossel
   */
  getNextBannerIndex(currentIndex: number, totalBanners: number): number {
    return (currentIndex + 1) % totalBanners;
  }

  /**
   * Calcula o banner anterior no carrossel
   */
  getPreviousBannerIndex(currentIndex: number, totalBanners: number): number {
    return currentIndex === 0 ? totalBanners - 1 : currentIndex - 1;
  }
}
