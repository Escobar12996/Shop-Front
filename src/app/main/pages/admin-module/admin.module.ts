import { NgModule, LOCALE_ID } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AdminComponent } from './admin.component';
import { AdminRoutingModule } from './admin-routing.module';
import { LoginComponent } from './pages/login/login.component';
import { ReactiveFormsModule } from '@angular/forms';
import { CategoryComponent } from './pages/category/category.component';
import { ProductComponent } from './pages/products/product.component';

@NgModule({
  declarations: [
    AdminComponent,
    LoginComponent,
    CategoryComponent,
    ProductComponent,
  ],
  imports: [
    RouterModule,
    CommonModule,
    AdminRoutingModule,
    ReactiveFormsModule,
  ],
  providers: [],
})
export class AdminPageModule {}
