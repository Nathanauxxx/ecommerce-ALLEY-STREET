import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { SharedModule } from '../../shared/shared.module';
import { SalvosComponent } from './salvos.component';

@NgModule({
  declarations: [SalvosComponent],
  imports: [
    SharedModule,
    RouterModule.forChild([{ path: '', component: SalvosComponent }])
  ]
})
export class SalvosModule {}
