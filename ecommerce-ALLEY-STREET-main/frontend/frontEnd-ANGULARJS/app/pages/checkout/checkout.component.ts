import { Component, DestroyRef, inject } from '@angular/core';
import { Router } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NgForm } from '@angular/forms';
import { Store } from '@ngrx/store';
import { combineLatest, map } from 'rxjs';
import { CartController, CartViewItem } from '../../controllers/cart.controller';
import { CartService } from '../../services/cart.service';
import { CheckoutApiService } from '../../services/checkout-api.service';
import { loadProducts } from '../../state/products/products.actions';
import { selectAllProducts } from '../../state/products/products.selectors';

type PaymentMethod = 'pix' | 'card';

@Component({
  selector: 'app-checkout',
  templateUrl: './checkout.component.html',
  styleUrls: ['./checkout.component.css']
})
export class CheckoutComponent {
  items: CartViewItem[] = [];
  total = 0;

  submitted = false;
  submitting = false;
  apiError = '';
  orderId = '';
  apiTotal: number | null = null;

  // Customer
  fullName = '';
  email = '';
  phone = '';

  // Address
  cep = '';
  street = '';
  number = '';
  complement = '';
  neighborhood = '';
  city = '';
  state = '';

  // Payment
  paymentMethod: PaymentMethod = 'pix';
  cardNumber = '';
  cardName = '';
  cardExpiry = '';
  cardCvv = '';

  private readonly destroyRef = inject(DestroyRef);

  constructor(
    private cartService: CartService,
    private cartController: CartController,
    private checkoutApi: CheckoutApiService,
    private router: Router,
    private store: Store
  ) {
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

  goToCart(): void {
    this.router.navigate(['/carrinho']);
  }

  startShopping(): void {
    this.router.navigate(['/produtos']);
  }

  placeOrder(form: NgForm): void {
    if (!this.items.length) {
      this.goToCart();
      return;
    }

    if (!form.valid) {
      form.control.markAllAsTouched();
      return;
    }

    if (this.submitting) return;

    this.submitting = true;
    this.apiError = '';

    const payload = {
      customer: {
        fullName: this.fullName,
        email: this.email,
        phone: this.phone
      },
      address: {
        cep: this.cep,
        street: this.street,
        number: this.number,
        complement: this.complement || undefined,
        neighborhood: this.neighborhood,
        city: this.city,
        state: this.state
      },
      paymentMethod: this.paymentMethod,
      items: this.items.map(i => ({
        productId: i.product.id,
        quantity: i.quantity
      }))
    };

    this.checkoutApi
      .checkout(payload)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: res => {
          this.orderId = res.orderId;
          this.apiTotal = res.total;
          this.cartService.clear();
          this.submitted = true;
          this.submitting = false;
        },
        error: err => {
          const message =
            err?.error?.message ||
            (err?.error?.error === 'validation_error'
              ? 'Confira os dados do formulário e tente novamente.'
              : null) ||
            'Não foi possível finalizar o pedido agora. Tente novamente.';

          this.apiError = message;
          this.submitting = false;
        }
      });
  }

  get isCard(): boolean {
    return this.paymentMethod === 'card';
  }
}
