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

    /*if (req.url.endsWith('/oauth/token')) {
      let headers = new HttpHeaders({
        Authorization: 'Basic YW5ndWxhcmFwcDoxMjM0NQ==', //////////editaaaaaaaaaaaaaaaaaaaaaaaaaaaaarrr
        'Content-Type': 'application/x-www-form-urlencoded',
      });

      clonedRequest = req.clone({ headers: headers });
    } else {
      if (this.allService.loginService.getProfile()?.access_token) {
        let headers = new HttpHeaders({
          Authorization:
            'Bearer ' + this.allService.loginService.getProfile()?.access_token,
        });

        clonedRequest = req.clone({ headers: headers });
      }
    }*/

    return next.handle(clonedRequest).pipe(
      catchError((err) => {
        if (err.status == 401) {
          this.allService.loginService.removeProfile();
          this.allService.router.navigateByUrl('/administracion/login?logout');
        }

        if (err.status == 0) {
          alert('Conexión al servidor perdido');
        }

        throw err;
      })
    );
  }
}
