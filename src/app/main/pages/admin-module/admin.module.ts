import { NgModule, LOCALE_ID } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AdminComponent } from './admin.component';
import { AdminRoutingModule } from './admin-routing.module';
import { LoginComponent } from './pages/login/login.component';
import { ReactiveFormsModule } from '@angular/forms';
import { CategoryComponent } from './pages/category/category.component';
import { ProductComponent } from './pages/products/product.component';
import { ComponentsInternalModule } from './components/componentsInternal.module';
import { CategoryModule } from './pages/category/category.module';

@NgModule({
  declarations: [
    AdminComponent,
    LoginComponent,
    ProductComponent,
  ],
  imports: [
    RouterModule,
    CommonModule,
    AdminRoutingModule,
    ReactiveFormsModule,
    ComponentsInternalModule,
    CategoryModule
  ],
  providers: [],
})
export class AdminPageModule {}
