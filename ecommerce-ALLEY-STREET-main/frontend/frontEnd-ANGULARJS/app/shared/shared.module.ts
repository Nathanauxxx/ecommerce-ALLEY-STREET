import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { MaterialModule } from '../material.module';
import { HeaderComponent } from '../components/header/header.component';
import { FooterComponent } from '../components/footer/footer.component';
import { ProductCardComponent } from '../components/product-card/product-card.component';

@NgModule({
  declarations: [HeaderComponent, FooterComponent, ProductCardComponent],
  imports: [CommonModule, RouterModule, FormsModule, MaterialModule],
  exports: [
    HeaderComponent,
    FooterComponent,
    ProductCardComponent,
    CommonModule,
    RouterModule,
    FormsModule,
    MaterialModule
  ]
})
export class SharedModule {}
