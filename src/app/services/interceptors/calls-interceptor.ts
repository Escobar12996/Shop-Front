import { Injectable } from '@angular/core';
import {
  HttpEvent,
  HttpInterceptor,
  HttpHandler,
  HttpRequest,
  HttpHeaders,
} from '@angular/common/http';
import { Observable } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { AllServices } from '../allServices.service';
import { environment } from 'src/assets/environments/environment';

export const needAuthentication = [
  '/api/user',
];


@Injectable()
export class CallsInterceptor implements HttpInterceptor {
  constructor(private allService: AllServices) { }

  intercept(
    req: HttpRequest<any>,
    next: HttpHandler
  ): Observable<HttpEvent<any>> {
    let clonedRequest = req;
    console.log(clonedRequest.url.replace(environment.apiUrl, ''))
    if (needAuthentication.includes(clonedRequest.url.replace(environment.apiUrl, ''))) {
      clonedRequest = clonedRequest.clone({
        headers: req.headers.set('Authorization', `Bearer ${this.allService.loginService.getProfile()?.token}`)
      });
    }

    return next.handle(clonedRequest).pipe(
      catchError((err) => {
        if (err.status == 401) {
          this.allService.loginService.removeProfile();
          this.allService.router.navigateByUrl('/administration/login?logout');
        }

        if (err.status == 0) {
          alert('Conexión al servidor perdido');
        }

        throw err;
      })
    );
  }
}
