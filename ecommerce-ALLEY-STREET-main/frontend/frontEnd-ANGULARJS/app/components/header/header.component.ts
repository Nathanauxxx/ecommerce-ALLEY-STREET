import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { DestroyRef, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import {
  HeaderController,
  HeaderNavCategory
} from '../../controllers/header.controller';
import { CartService } from '../../services/cart.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent implements OnInit {
  searchQuery: string = '';
  isMenuOpen: boolean = false;
  currentCategory: string | null = null;

  isAuthOpen = false;
  authMode: 'login' | 'create' = 'login';
  authEmail = '';
  authPassword = '';
  authError: string | null = null;
  isLoggedIn = false;

  cartCount = 0;

  categories: HeaderNavCategory[] = [];

  constructor(
    private router: Router,
    private headerController: HeaderController,
    private cartService: CartService,
    private authService: AuthService
  ) { }

  private readonly destroyRef = inject(DestroyRef);

  ngOnInit(): void {
    this.categories = this.headerController.getNavigationMenu();

    this.cartCount = this.cartService.getCountSnapshot();
    this.cartService.lines$
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(() => {
        this.cartCount = this.cartService.getCountSnapshot();
      });

    // Login automático se dados existirem no localStorage
    const email = window.localStorage.getItem('alley-street.auth.email');
    const password = window.localStorage.getItem('alley-street.auth.password');
    if (email && password) {
      this.authEmail = email;
      this.authPassword = password;
      this.authMode = 'login';
      this.isLoggedIn = true;
    }
  }

  goToCart(): void {
    this.router.navigate(['/carrinho']);
  }

  goToWishlist(): void {
    this.closeMenu();
    this.router.navigate(['/salvos']);
  }

  openAuth(mode: 'login' | 'create' = 'login'): void {
    this.closeMenu();
    this.isAuthOpen = true;
    this.authMode = mode;
    this.authError = null;
  }

  closeAuth(): void {
    this.isAuthOpen = false;
    this.authError = null;
    this.authPassword = '';
  }

  switchAuthMode(mode: 'login' | 'create'): void {
    this.authMode = mode;
    this.authError = null;
    if (mode === 'create') {
      this.closeAuth();
      this.router.navigate(['/criar-conta']);
    }
  }

  submitAuth(): void {
    this.authError = null;

    const email = (this.authEmail || '').trim();
    const password = this.authPassword || '';

    if (!email || !email.includes('@')) {
      this.authError = 'Informe um e-mail válido.';
      return;
    }

    if (!password || password.length < 6) {
      this.authError = 'A senha deve ter pelo menos 6 caracteres.';
      return;
    }

    this.authService.login({ email, password }).subscribe({
      next: (res) => {
        window.localStorage.setItem('alley-street.auth.email', email);
        window.localStorage.setItem('alley-street.auth.mode', this.authMode);
        window.localStorage.setItem('alley-street.auth.password', password);
        this.isLoggedIn = true;
        this.closeAuth();
      },
      error: (err) => {
        this.authError = err?.error || 'Usuário ou senha inválidos.';
      }
    });
  }

  onSearch(): void {
    const route = this.headerController.buildSearchRoute(this.searchQuery);
    if (!route) return;
    this.router.navigate(route.commands, { queryParams: route.queryParams });
  }

  onCategoryNavClick(event: MouseEvent, categoryName: string): void {
    // On touch devices there is no hover; first tap should open the mega-menu
    // so the user can access subcategories. Second tap navigates.
    const shouldOpenMenu = !this.isMenuOpen || this.currentCategory !== categoryName;
    if (shouldOpenMenu) {
      event.preventDefault();
      this.toggleMenu(categoryName);
      return;
    }

    // Menu already open for this category: allow navigation and close menu.
    this.closeMenu();
  }

  toggleMenu(categoryName?: string): void {
    const nextState = this.headerController.toggleMenu(
      { isMenuOpen: this.isMenuOpen, currentCategory: this.currentCategory },
      categoryName
    );
    this.isMenuOpen = nextState.isMenuOpen;
    this.currentCategory = nextState.currentCategory;
  }

  closeMenu(): void {
    const nextState = this.headerController.closeMenu();
    this.isMenuOpen = nextState.isMenuOpen;
    this.currentCategory = nextState.currentCategory;
  }

  getCurrentCategoryData() {
    return this.headerController.getCurrentCategoryData(this.categories, this.currentCategory);
  }
}
