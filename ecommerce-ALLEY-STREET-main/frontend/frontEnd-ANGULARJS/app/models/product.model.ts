export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  image: string;
  description: string;
  colors?: number;
  badge?: string;
}

export interface Category {
  name: string;
  path: string;
  subcategories?: Subcategory[];
}

export interface Subcategory {
  name: string;
  path: string;
}
