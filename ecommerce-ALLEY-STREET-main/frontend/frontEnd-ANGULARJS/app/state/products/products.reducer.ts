import { createReducer, on } from '@ngrx/store';
import { loadProducts, loadProductsFailure, loadProductsSuccess } from './products.actions';
import { Product } from '../../models/product.model';
import { Action } from '@ngrx/store';

export interface ProductsState {
  items: Product[];
  loading: boolean;
  error: string | null;
}

export const initialState: ProductsState = {
  items: [],
  loading: false,
  error: null
};

const _productsReducer = createReducer(
  initialState,
  on(loadProducts, (state) => ({ ...state, loading: true, error: null })),
  on(loadProductsSuccess, (state, { products }) => ({ ...state, items: products, loading: false })),
  on(loadProductsFailure, (state, { error }) => ({ ...state, loading: false, error }))
);

export function productsReducer(state: ProductsState | undefined, action: Action) {
  return _productsReducer(state, action);
}
