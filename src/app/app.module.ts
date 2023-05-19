import { HttpClientModule } from '@angular/common/http';
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { RouterModule } from '@angular/router';
import { AppRoutingModule } from './app-routing.module';

import { AppComponent } from './app.component';
import { AllServices } from './services/allServices.service';
import { httpInterceptorProviders } from './services/interceptors';
import { LoginServices } from './services/login.service';
import { ApiModule } from 'api/api.module';

@NgModule({
  declarations: [
    AppComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    RouterModule,
    HttpClientModule,
    ApiModule.forRoot({ rootUrl: 'http://192.168.214.131:8000/api' }),
  ],
  providers: [
    LoginServices,
    AllServices,
    httpInterceptorProviders,
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
