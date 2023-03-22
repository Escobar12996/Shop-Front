import { NgModule, LOCALE_ID } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ReactiveFormsModule } from '@angular/forms';
import { ProductComponent } from './product.component';
import { NewProductComponent } from './new-product/new-product.component';

@NgModule({
  declarations: [
    ProductComponent,
    NewProductComponent
  ],
  imports: [
    RouterModule,
    CommonModule,
    ReactiveFormsModule
  ],
  providers: [],
})
export class ProductModule {}
