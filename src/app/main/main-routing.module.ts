import { RouterModule, Routes } from '@angular/router';
import { NgModule } from '@angular/core';
import { MainComponent } from './main.component';
import { UserGuard } from '../services/guards/user.guard';

const routes: Routes = [
  {
    path: '',
    component: MainComponent,
    children: [
      {
        path: '',
        loadChildren: () =>
          import('./pages/external-module/external.module').then(
            (m) => m.ExternalPageModule
          ),
      },
      {
        path: 'administration',
        loadChildren: () =>
          import('./pages/admin-module/admin.module').then(
            (m) => m.AdminPageModule
          )
      },
      { path: '', pathMatch: 'full', redirectTo: '/home' },
      { path: '**', pathMatch: 'full', redirectTo: '/home' },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class MainRoutingModule {}
