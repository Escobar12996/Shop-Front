import { Injectable } from '@angular/core';
import { LoginServices } from './login.service';
import { ActivatedRoute, Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AllServices {

  constructor(
    public loginService: LoginServices,
    public router: Router,
    public activeRoute: ActivatedRoute
  ) {
  }
}
