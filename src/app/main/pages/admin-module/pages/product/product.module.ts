import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ProductComponent } from './product.component';
import { ComponentsInternalModule } from "../../components/components-Internal.module";
import { ProductFormComponent } from './productForm/productForm.component';

@NgModule({
    declarations: [
      ProductComponent,
      ProductFormComponent
    ],
    providers: [],
    imports: [
    ReactiveFormsModule,
    RouterModule,
    FormsModule,
    CommonModule,
    ComponentsInternalModule
]
})
export class ProductModule {}
