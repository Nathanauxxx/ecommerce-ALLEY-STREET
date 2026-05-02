import { Injectable } from '@angular/core';
import { CartLine } from '../models/cart.model';
import { Product } from '../models/product.model';

export interface CartViewItem {
  product: Product;
  quantity: number;
  lineTotal: number;
}

@Injectable()
export class CartController {
  buildViewItems(lines: CartLine[], byId: (id: number) => Product | undefined): CartViewItem[] {
    const items: CartViewItem[] = [];

    for (const line of lines) {
      const product = byId(line.productId);
      if (!product) {
        continue;
      }

      const quantity = Math.max(1, Math.trunc(line.quantity));
      items.push({
        product,
        quantity,
        lineTotal: product.price * quantity
      });
    }

    return items;
  }

  total(items: CartViewItem[]): number {
    return items.reduce((sum, i) => sum + i.lineTotal, 0);
  }
}
