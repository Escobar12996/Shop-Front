import { RouterModule, Routes } from '@angular/router';
import { NgModule } from '@angular/core';
import { ExternalComponent } from './external.component';
import { HomeComponent } from './pages/login/home.component';

const routes: Routes = [
  {
    path: '',
    component: ExternalComponent,
    children: [

      { path: 'home', component: HomeComponent },
      { path: '', pathMatch: 'full', redirectTo: 'home' },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ExternalRoutingModule {}
