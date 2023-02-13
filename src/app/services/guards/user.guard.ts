import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import {
  ActivatedRouteSnapshot,
  CanActivate,
  Router,
  RouterStateSnapshot,
  UrlTree,
} from '@angular/router';
import { lastValueFrom, Observable } from 'rxjs';
import { AllServices } from '../allServices.service';

@Injectable({
  providedIn: 'root',
})
export class UserGuard implements CanActivate {
  constructor(private allServices: AllServices) {}

  async canActivate(
    next: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
  ): Promise<boolean> {
    let user = this.allServices.loginService.getProfile();

    if (user) {
      const user$ = this.allServices.loginService.getUser();
      user = await lastValueFrom(user$);
    }

    if (!user && state.url.includes('administracion') && !state.url.includes('/login')) {
      this.allServices.router.navigateByUrl('/administracion/login');
      return false;
    } else if (user && state.url.includes('/administracion/login')) {
      this.allServices.router.navigateByUrl('/administracion/dashboard');
      return false;
    }

    return true;
  }
}
