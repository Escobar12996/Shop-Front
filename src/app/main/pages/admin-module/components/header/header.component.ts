import { Component, OnInit } from '@angular/core';
import { AllServices } from 'src/app/services/allServices.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss'],
})
export class HeaderComponent {
  userMenuProfile = false;

  constructor(private allServices: AllServices) {}

  userMenu(bool: boolean) {
    this.userMenuProfile = bool;
  }

  closeSesion() {
    this.allServices.loginService.removeProfile();
    this.allServices.router.navigateByUrl('/login?logout=');
  }
}
