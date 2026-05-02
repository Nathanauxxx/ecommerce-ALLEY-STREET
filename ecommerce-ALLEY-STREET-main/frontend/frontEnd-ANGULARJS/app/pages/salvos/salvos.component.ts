import { Component, DestroyRef, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Store } from '@ngrx/store';
import { Product } from '../../models/product.model';
import { WishlistService } from '../../services/wishlist.service';
import { loadProducts } from '../../state/products/products.actions';
import { selectAllProducts } from '../../state/products/products.selectors';

@Component({
  selector: 'app-salvos',
  templateUrl: './salvos.component.html',
  styleUrls: ['./salvos.component.css']
})
export class SalvosComponent {
  private wishlistIds: readonly number[] = [];
  private readonly destroyRef = inject(DestroyRef);
  private allProducts: Product[] = [];

  constructor(
    private wishlistService: WishlistService,
    private store: Store
  ) {
    this.store.dispatch(loadProducts());

    this.wishlistService.ids$
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(ids => {
        this.wishlistIds = ids;
      });

    this.store
      .select(selectAllProducts)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(items => {
        this.allProducts = items;
      });
  }

  get items(): Product[] {
    const byId = new Map(this.allProducts.map(p => [p.id, p] as const));
    return this.wishlistIds.map(id => byId.get(id)).filter((p): p is Product => !!p);
  }

  get missingCount(): number {
    const byId = new Set(this.allProducts.map(p => p.id));
    return this.wishlistIds.reduce((sum, id) => sum + (byId.has(id) ? 0 : 1), 0);
  }

  trackById(_: number, item: Product): number {
    return item.id;
  }
}
