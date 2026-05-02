import { Component, Input } from '@angular/core';
import { Router } from '@angular/router';
import { Product } from '../../models/product.model';
import { CartService } from '../../services/cart.service';
import { WishlistService } from '../../services/wishlist.service';

@Component({
  selector: 'app-product-card',
  templateUrl: './product-card.component.html',
  styleUrls: ['./product-card.component.css']
})
export class ProductCardComponent {
  @Input() product!: Product;

  constructor(
    private router: Router,
    private cartService: CartService,
    private wishlistService: WishlistService
  ) {}

  openDetail(): void {
    if (!this.product) return;
    this.router.navigate(['/produto', this.product.id]);
  }

  onKeydown(event: KeyboardEvent): void {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      this.openDetail();
    }
  }

  get isSaved(): boolean {
    return this.wishlistService.isSaved(this.product?.id);
  }

  toggleSaved(event: MouseEvent): void {
    event.stopPropagation();
    this.wishlistService.toggle(this.product?.id);
  }

  addToCart(): void {
    if (!this.product) return;
    this.cartService.add(this.product.id, 1);
  }
}
