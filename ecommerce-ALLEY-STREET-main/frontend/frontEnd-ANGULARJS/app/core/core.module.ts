import { NgModule, Optional, SkipSelf } from '@angular/core';
import { ProductService } from '../services/product.service';
import { ProductsController } from '../controllers/products.controller';
import { HeaderController } from '../controllers/header.controller';
import { HomeController } from '../controllers/home.controller';
import { AdminController } from '../controllers/admin.controller';
import { CartService } from '../services/cart.service';
import { CartController } from '../controllers/cart.controller';
import { WishlistService } from '../services/wishlist.service';

@NgModule({
  providers: [
    ProductService,
    CartService,
    WishlistService,
    ProductsController,
    CartController,
    HeaderController,
    HomeController,
    AdminController
  ]
})
export class CoreModule {
  constructor(@Optional() @SkipSelf() parentModule: CoreModule) {
    if (parentModule) {
      throw new Error('CoreModule is already loaded. Import it in the AppModule only.');
    }
  }
}
