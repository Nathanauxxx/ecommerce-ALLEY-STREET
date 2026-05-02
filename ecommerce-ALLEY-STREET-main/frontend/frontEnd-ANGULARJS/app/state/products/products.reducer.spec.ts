import { productsReducer, initialState } from './products.reducer';
import { loadProducts, loadProductsFailure, loadProductsSuccess } from './products.actions';
import { Product } from '../../models/product.model';

describe('productsReducer', () => {
  it('should set loading true on loadProducts', () => {
    const state = productsReducer(initialState, loadProducts());
    expect(state.loading).toBe(true);
    expect(state.error).toBeNull();
  });

  it('should store items on loadProductsSuccess', () => {
    const products: Product[] = [{ id: 1, name: 'x', category: 'c', price: 1, image: 'i', description: 'd' }];
    const state = productsReducer({ ...initialState, loading: true }, loadProductsSuccess({ products }));
    expect(state.loading).toBe(false);
    expect(state.items).toHaveLength(1);
  });

  it('should store error on loadProductsFailure', () => {
    const state = productsReducer({ ...initialState, loading: true }, loadProductsFailure({ error: 'boom' }));
    expect(state.loading).toBe(false);
    expect(state.error).toBe('boom');
  });
});
