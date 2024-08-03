import { Injectable } from '@angular/core';
import { LoginServices } from './login.service';
import { ActivatedRoute, Router } from '@angular/router';
import { BehaviorSubject } from 'rxjs';
import { FilesServices } from './files.services';
import { environment } from 'src/assets/environments/environment';

@Injectable({
  providedIn: 'root',
})
export class AllServices {
  loadingNumber: BehaviorSubject<number> = new BehaviorSubject<number>(0);
  public enviromentUrl: string = environment.apiUrl;

  constructor(
    public loginService: LoginServices,
    public router: Router,
    public activeRoute: ActivatedRoute,
    public filesServices: FilesServices
  ) {}

  loadPageAdd() {
    this.loadingNumber.next(this.loadingNumber.value + 1);
  }

  loadPageDisable() {
    if (this.loadingNumber.value > 0) {
      this.loadingNumber.next(this.loadingNumber.value - 1);
    }
  }
}
