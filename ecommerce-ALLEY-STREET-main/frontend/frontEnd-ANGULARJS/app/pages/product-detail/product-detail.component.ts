import { Component, DestroyRef, OnInit, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Product } from '../../models/product.model';
import { CartService } from '../../services/cart.service';
import { WishlistService } from '../../services/wishlist.service';
import { loadProducts } from '../../state/products/products.actions';
import { selectProductById } from '../../state/products/products.selectors';

@Component({
  selector: 'app-product-detail',
  templateUrl: './product-detail.component.html',
  styleUrls: ['./product-detail.component.css']
})
export class ProductDetailComponent implements OnInit {
  product: Product | null = null;
  private readonly destroyRef = inject(DestroyRef);

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private cartService: CartService,
    private wishlistService: WishlistService,
    private store: Store
  ) {}

  ngOnInit(): void {
    this.store.dispatch(loadProducts());

    this.route.paramMap.subscribe(params => {
      const raw = params.get('id');
      const id = raw ? Number(raw) : NaN;
      if (!Number.isFinite(id)) {
        this.product = null;
        return;
      }

      const safeId = Math.trunc(id);
      this.store
        .select(selectProductById(safeId))
        .pipe(takeUntilDestroyed(this.destroyRef))
        .subscribe(p => {
          this.product = p ?? null;
        });
    });
  }

  goBack(): void {
    this.router.navigate(['/produtos']);
  }

  get isSaved(): boolean {
    return this.wishlistService.isSaved(this.product?.id);
  }

  toggleSaved(): void {
    this.wishlistService.toggle(this.product?.id);
  }

  addToCart(): void {
    if (!this.product) return;
    this.cartService.add(this.product.id, 1);
  }
}
