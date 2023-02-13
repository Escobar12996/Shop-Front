import { RouterModule, Routes } from '@angular/router';
import { NgModule } from '@angular/core';
import { AdminComponent } from './admin.component';
import { LoginComponent } from './pages/login/login.component';
import { CategoryComponent } from './pages/category/category.component';
import { ProductComponent } from './pages/products/product.component';
import { UserGuard } from 'src/app/services/guards/user.guard';

const routes: Routes = [
  {
    path: '',
    component: AdminComponent,
    children: [
      { path: 'login', component: LoginComponent, canActivate: [UserGuard] },
      { path: 'category', component: CategoryComponent, canActivate: [UserGuard] },
      { path: 'dashboard', component: CategoryComponent, canActivate: [UserGuard] },
      { path: 'product', component: ProductComponent, canActivate: [UserGuard] },
      { path: '**', pathMatch: 'full', redirectTo: '/home' }
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AdminRoutingModule {}
