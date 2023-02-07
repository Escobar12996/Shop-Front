import { NgModule, LOCALE_ID } from '@angular/core';
import { CommonModule, registerLocaleData } from '@angular/common';

import localeEs from '@angular/common/locales/es';
import { ExternalRoutingModule } from './external-routing.module';
import { RouterModule } from '@angular/router';
import { ExternalComponent } from './external.component';
import { HomeComponent } from './pages/login/home.component';


@NgModule({
  declarations: [
    ExternalComponent,
    HomeComponent
  ],
  imports: [
    RouterModule,
    CommonModule,
    ExternalRoutingModule
  ],
  providers: []
})
export class ExternalPageModule { }
