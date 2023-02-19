import { RouterModule, Routes } from '@angular/router';
import { NgModule } from '@angular/core';
import { ExternalComponent } from './external.component';
import { HomeComponent } from './pages/home/home.component';
import { CategoryComponent } from './pages/category/category.component';
import { ProductComponent } from './pages/product/product.component';

const routes: Routes = [
  {
    path: '',
    component: ExternalComponent,
    children: [

      { path: 'home', component: HomeComponent },
      { path: 'category/:urlCaregory', component: CategoryComponent },
      { path: 'product/:urlProduct', component: ProductComponent },
      { path: '', pathMatch: 'full', redirectTo: '/home' },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ExternalRoutingModule {}
