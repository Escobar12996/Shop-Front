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
import { environment } from 'src/assets/environments/environment';

@NgModule({
  declarations: [
    AppComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    RouterModule,
    HttpClientModule,
    ApiModule.forRoot({ rootUrl: environment.apiUrl + '/api' }),
  ],
  providers: [
    LoginServices,
    AllServices,
    httpInterceptorProviders,
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
