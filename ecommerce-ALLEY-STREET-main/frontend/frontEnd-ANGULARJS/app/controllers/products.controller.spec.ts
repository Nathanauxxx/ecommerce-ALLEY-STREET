import { ProductsController } from './products.controller';
import { Product } from '../models/product.model';

describe('ProductsController', () => {
  const baseProducts: Product[] = [
    {
      id: 1,
      name: 'Tênis Azul',
      category: 'Calçados',
      price: 100,
      image: 'x',
      description: 'Confortável'
    },
    {
      id: 2,
      name: 'Camiseta Preta',
      category: 'Roupas',
      price: 50,
      image: 'y',
      description: 'Algodão'
    }
  ];

  const mockProductService = {
    getAllProducts: (): Product[] => baseProducts,
    getProductsByCategory: (category: string): Product[] =>
      baseProducts.filter(p => p.category.toLowerCase().includes(category.toLowerCase())),
    getProductById: (id: number): Product | undefined => baseProducts.find(p => p.id === id),
    searchProducts: (q: string): Product[] =>
      baseProducts.filter(p => p.name.toLowerCase().includes(q.toLowerCase()))
  };

  it('filterBySearch should filter by name/category/description', () => {
    const controller = new ProductsController(mockProductService);
    expect(controller.filterBySearch(baseProducts, 'azul')).toHaveLength(1);
    expect(controller.filterBySearch(baseProducts, 'roupas')).toHaveLength(1);
    expect(controller.filterBySearch(baseProducts, 'algodão')).toHaveLength(1);
  });

  it('sortProducts should support sortBy="name"', () => {
    const controller = new ProductsController(mockProductService);
    const sorted = controller.sortProducts(baseProducts, 'name');
    expect(sorted[0].name).toBe('Camiseta Preta');
    expect(sorted[1].name).toBe('Tênis Azul');
  });
});
