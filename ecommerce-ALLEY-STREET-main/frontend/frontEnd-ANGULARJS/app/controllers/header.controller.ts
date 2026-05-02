import { Injectable } from '@angular/core';

export interface HeaderNavItem {
  name: string;
  path: string;
}

export interface HeaderNavSubcategories {
  homem?: HeaderNavItem[];
  mulher?: HeaderNavItem[];
  infantil?: HeaderNavItem[];
  colecoes?: HeaderNavItem[];
  infalivel?: HeaderNavItem[];
  principal?: HeaderNavItem[];
}

export interface HeaderNavCategory {
  name: string;
  path: string;
  subcategories?: HeaderNavSubcategories;
}

export interface HeaderMenuState {
  isMenuOpen: boolean;
  currentCategory: string | null;
}

/**
 * CONTROLLER - Gerencia a lógica do Header/Navegação
 * Responsável por menu, busca e navegação
 */
@Injectable()
export class HeaderController {
  
  /**
   * Retorna estrutura do menu de navegação
   */
  getNavigationMenu(): HeaderNavCategory[] {
    return [
      {
        name: 'CALÇADOS',
        path: '/calcados',
        subcategories: {
          homem: [
            { name: 'Novidades', path: '/calcados/homem/novidades' },
            { name: 'Tênis', path: '/calcados/homem/tenis' },
            { name: 'Fashion', path: '/calcados/homem/fashion' },
            { name: 'Corrida', path: '/calcados/homem/corrida' },
            { name: 'Academia e Treino', path: '/calcados/homem/academia' },
            { name: 'Outdoor', path: '/calcados/homem/outdoor' },
            { name: 'Chuteiras', path: '/calcados/homem/chuteiras' },
            { name: 'Basquete', path: '/calcados/homem/basquete' },
            { name: 'Skate', path: '/calcados/homem/skate' },
            { name: 'Chinelos e Sandálias', path: '/calcados/homem/chinelos' },
            { name: 'Originals', path: '/calcados/homem/originals' },
            { name: 'Tênis Confortável', path: '/calcados/homem/confortavel' },
            { name: 'Meias', path: '/calcados/homem/meias' },
            { name: 'Outlet de Calçados', path: '/outlet/calcados/homem' }
          ],
          mulher: [
            { name: 'Novidades', path: '/calcados/mulher/novidades' },
            { name: 'Ver Todos os Tênis', path: '/calcados/mulher/todos' },
            { name: 'Fashion', path: '/calcados/mulher/fashion' },
            { name: 'Corrida', path: '/calcados/mulher/corrida' },
            { name: 'Academia e Treino', path: '/calcados/mulher/academia' },
            { name: 'Chuteiras', path: '/calcados/mulher/chuteiras' },
            { name: 'Basquete', path: '/calcados/mulher/basquete' },
            { name: 'Skate', path: '/calcados/mulher/skate' },
            { name: 'Chinelos e Sandálias', path: '/calcados/mulher/chinelos' },
            { name: 'Tênis de Plataforma', path: '/calcados/mulher/plataforma' },
            { name: 'Originals', path: '/calcados/mulher/originals' },
            { name: 'Tênis Confortável', path: '/calcados/mulher/confortavel' },
            { name: 'Meias', path: '/calcados/mulher/meias' },
            { name: 'Outlet de calçados', path: '/outlet/calcados/mulher' }
          ],
          infantil: [
            { name: 'Ver Todos os Tênis', path: '/calcados/infantil/todos' },
            { name: 'Chuteiras', path: '/calcados/infantil/chuteiras' },
            { name: 'Sandálias', path: '/calcados/infantil/sandalias' },
            { name: 'Originals', path: '/calcados/infantil/originals' },
            { name: 'Tênis Confortável', path: '/calcados/infantil/confortavel' },
            { name: 'Meias', path: '/calcados/infantil/meias' },
            { name: 'Outlet de calçados', path: '/outlet/calcados/infantil' }
          ],
          colecoes: [
            { name: 'Superstar', path: '/colecoes/superstar' },
            { name: 'Samba', path: '/colecoes/samba' },
            { name: 'Gazelle', path: '/colecoes/gazelle' },
            { name: 'Spezial', path: '/colecoes/spezial' },
            { name: 'SL72', path: '/colecoes/sl72' },
            { name: 'Forum', path: '/colecoes/forum' },
            { name: 'Stan Smith', path: '/colecoes/stan-smith' },
            { name: 'Adizero', path: '/colecoes/adizero' },
            { name: 'Supernova', path: '/colecoes/supernova' },
            { name: 'Ultraboost', path: '/colecoes/ultraboost' },
            { name: 'Terrex', path: '/colecoes/terrex' },
            { name: 'Adi2000', path: '/colecoes/adi2000' },
            { name: 'Campus', path: '/colecoes/campus' },
            { name: 'Rivalry', path: '/colecoes/rivalry' }
          ],
          infalivel: [
            { name: 'Tênis', path: '/infalivel/tenis' },
            { name: 'Tênis Branco', path: '/infalivel/tenis-branco' },
            { name: 'Tênis Preto', path: '/infalivel/tenis-preto' },
            { name: 'Tênis Vermelho', path: '/infalivel/tenis-vermelho' },
            { name: 'Tênis de plataforma', path: '/infalivel/tenis-plataforma' },
            { name: 'TÊNIS ESPORTIVO', path: '/infalivel/tenis-esportivo' },
            { name: 'Tênis de Caminhada', path: '/infalivel/tenis-caminhada' }
          ]
        }
      },
      {
        name: 'MULHER',
        path: '/mulher',
        subcategories: {
          principal: [
            { name: 'Novidades', path: '/mulher/novidades' },
            { name: 'Ver Todos os Tênis', path: '/mulher/tenis' },
            { name: 'Fashion', path: '/mulher/fashion' },
            { name: 'Corrida', path: '/mulher/corrida' },
            { name: 'Academia e Treino', path: '/mulher/academia' },
            { name: 'Outdoor', path: '/mulher/outdoor' },
            { name: 'Chuteiras', path: '/mulher/chuteiras' },
            { name: 'Basquete', path: '/mulher/basquete' },
            { name: 'Skate', path: '/mulher/skate' }
          ]
        }
      },
      {
        name: 'HOMEM',
        path: '/homem',
        subcategories: {
          principal: [
            { name: 'Novidades', path: '/homem/novidades' },
            { name: 'Tênis', path: '/homem/tenis' },
            { name: 'Fashion', path: '/homem/fashion' },
            { name: 'Corrida', path: '/homem/corrida' },
            { name: 'Academia e Treino', path: '/homem/academia' }
          ]
        }
      },
      {
        name: 'INFANTIL',
        path: '/infantil',
        subcategories: {
          principal: [
            { name: 'Ver Todos os Tênis', path: '/infantil/tenis' },
            { name: 'Chuteiras', path: '/infantil/chuteiras' },
            { name: 'Sandálias', path: '/infantil/sandalias' }
          ]
        }
      },
      {
        name: 'OUTLET',
        path: '/outlet',
        subcategories: {
          principal: [{ name: 'Outlet de calçados', path: '/outlet/calcados' }]
        }
      }
    ];
  }

  toggleMenu(state: HeaderMenuState, categoryName?: string): HeaderMenuState {
    if (categoryName) {
      const currentCategory = state.currentCategory === categoryName ? null : categoryName;
      return { currentCategory, isMenuOpen: currentCategory !== null };
    }

    const isMenuOpen = !state.isMenuOpen;
    return { currentCategory: null, isMenuOpen };
  }

  closeMenu(): HeaderMenuState {
    return { currentCategory: null, isMenuOpen: false };
  }

  getCurrentCategoryData(categories: HeaderNavCategory[], currentCategory: string | null) {
    return categories.find(c => c.name === currentCategory);
  }

  buildSearchRoute(rawQuery: string): { commands: string[]; queryParams: Record<string, string> } | null {
    if (!this.validateSearchQuery(rawQuery)) {
      return null;
    }

    const query = this.sanitizeSearchQuery(rawQuery);
    return { commands: ['/produtos'], queryParams: { q: query } };
  }

  /**
   * Valida query de busca
   */
  validateSearchQuery(query: string): boolean {
    return !!(query && query.trim().length >= 2);
  }

  /**
   * Sanitiza query de busca
   */
  sanitizeSearchQuery(query: string): string {
    return query.trim().toLowerCase();
  }
}
