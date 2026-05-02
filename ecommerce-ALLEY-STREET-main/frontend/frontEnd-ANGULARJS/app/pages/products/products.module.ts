import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ProductsComponent } from './products.component';
import { SharedModule } from '../../shared/shared.module';

@NgModule({
  declarations: [ProductsComponent],
  imports: [
    SharedModule,
    RouterModule.forChild([
      { path: '', component: ProductsComponent },
      // Allow deep-links from header mega-menu like /calcados/homem/tenis
      // without needing dedicated routes per subcategory.
      { path: '**', component: ProductsComponent }
    ])
  ]
})
export class ProductsModule {}
