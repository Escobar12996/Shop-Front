import { Component } from '@angular/core';
import { AllServices } from 'src/app/services/allServices.service';

@Component({
  selector: 'app-main',
  templateUrl: './admin.component.html',
})
export class AdminComponent {

  constructor(public allServices: AllServices) { }

  headerView(){
    if (this.allServices.router.url.includes("/login")){
      return false;
    }
    return true;
  }
}
