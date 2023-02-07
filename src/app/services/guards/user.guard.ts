import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import {
  ActivatedRouteSnapshot,
  CanActivate,
  Router,
  RouterStateSnapshot,
  UrlTree,
} from '@angular/router';
import { Observable } from 'rxjs';
import { AllServices } from '../allServices.service';


@Injectable({
  providedIn: 'root',
})
export class UserGuard implements CanActivate {

  constructor(
    private allServices: AllServices,
  ) {

  }

  canActivate(
    next: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
  ): boolean {
    if (state.url === "/administracion/login" && this.allServices.loginService.getProfile() !== undefined) {
      this.allServices.router.navigateByUrl('/administracion/dashboard');
      return false;
    }
    return true;
  }


}







