import { NgModule, LOCALE_ID } from '@angular/core';
import { CommonModule, registerLocaleData } from '@angular/common';

import localeEs from '@angular/common/locales/es';
import { ExternalRoutingModule } from './external-routing.module';
import { RouterModule } from '@angular/router';
import { ExternalComponent } from './external.component';
import { HomeComponent } from './pages/home/home.component';
import { CategoryComponent } from './pages/category/category.component';
import { ProductComponent } from './pages/product/product.component';


@NgModule({
  declarations: [
    ExternalComponent,
    HomeComponent,
    CategoryComponent,
    ProductComponent
  ],
  imports: [
    RouterModule,
    CommonModule,
    ExternalRoutingModule
  ],
  providers: []
})
export class ExternalPageModule { }
