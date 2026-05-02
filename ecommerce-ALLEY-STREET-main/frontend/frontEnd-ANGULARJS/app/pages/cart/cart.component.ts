import { Component, OnInit, inject, DestroyRef } from '@angular/core';
import { Router } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Store } from '@ngrx/store';
import { combineLatest, map } from 'rxjs';
import { CartController, CartViewItem } from '../../controllers/cart.controller';
import { CartService } from '../../services/cart.service';
import { loadProducts } from '../../state/products/products.actions';
import { selectAllProducts } from '../../state/products/products.selectors';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css']
})
export class CartComponent implements OnInit {
  items: CartViewItem[] = [];
  total = 0;

  private readonly destroyRef = inject(DestroyRef);

  constructor(
    private cartService: CartService,
    private cartController: CartController,
    private router: Router,
    private store: Store
  ) {}

  ngOnInit(): void {
    this.store.dispatch(loadProducts());

    combineLatest([this.cartService.lines$, this.store.select(selectAllProducts)])
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        map(([lines, products]) => {
          const byId = new Map(products.map(p => [p.id, p] as const));
          const items = this.cartController.buildViewItems(lines, id => byId.get(id));
          const total = this.cartController.total(items);
          return { items, total };
        })
      )
      .subscribe(vm => {
        this.items = vm.items;
        this.total = vm.total;
      });
  }

  startShopping(): void {
    this.router.navigate(['/produtos']);
  }

  goToCheckout(): void {
    this.router.navigate(['/checkout']);
  }

  inc(productId: number, current: number): void {
    this.cartService.updateQuantity(productId, current + 1);
  }

  dec(productId: number, current: number): void {
    this.cartService.updateQuantity(productId, current - 1);
  }

  onQuantityChange(productId: number, value: string): void {
    const n = Number(value);
    if (!Number.isFinite(n)) {
      return;
    }
    this.cartService.updateQuantity(productId, Math.trunc(n));
  }

  remove(productId: number): void {
    this.cartService.remove(productId);
  }

  clear(): void {
    const ok = confirm('Esvaziar carrinho?');
    if (!ok) return;
    this.cartService.clear();
  }
}
