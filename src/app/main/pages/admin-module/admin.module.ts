import { NgModule, LOCALE_ID } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AdminComponent } from './admin.component';
import { AdminRoutingModule } from './admin-routing.module';
import { LoginComponent } from './pages/login/login.component';
import { ReactiveFormsModule } from '@angular/forms';
import { ProductComponent } from './pages/products/product.component';
import { CategoryModule } from './pages/category/category.module';
import { ComponentsInternalModule } from './components/components-Internal.module';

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
