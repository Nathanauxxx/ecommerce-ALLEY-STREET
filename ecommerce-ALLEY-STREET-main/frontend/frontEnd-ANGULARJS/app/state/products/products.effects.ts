import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, map, of, switchMap } from 'rxjs';
import { ProductService } from '../../services/product.service';
import { ProductApiService } from '../../services/product-api.service';
import { loadProducts, loadProductsFailure, loadProductsSuccess } from './products.actions';

@Injectable()
export class ProductsEffects {
  loadProducts$ = createEffect(() =>
    this.actions$.pipe(
      ofType(loadProducts),
      switchMap(() =>
        this.productApi.getAll().pipe(
          map(products => loadProductsSuccess({ products })),
          catchError(err => {
            // Fallback to local storage source if backend is down.
            try {
              const fallback = this.productService.getAllProducts();
              return of(loadProductsSuccess({ products: fallback }));
            } catch {
              const message = err instanceof Error ? err.message : 'Failed to load products';
              return of(loadProductsFailure({ error: message }));
            }
          })
        )
      )
    )
  );

  constructor(
    private actions$: Actions,
    private productService: ProductService,
    private productApi: ProductApiService
  ) {}
}
