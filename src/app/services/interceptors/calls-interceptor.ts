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

@Injectable()
export class CallsInterceptor implements HttpInterceptor {
  constructor(private allService: AllServices) {}

  intercept(
    req: HttpRequest<any>,
    next: HttpHandler
  ): Observable<HttpEvent<any>> {
    let clonedRequest = req;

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
