import { Component, OnInit } from '@angular/core';
import { AllServices } from 'src/app/services/allServices.service';

@Component({
  selector: 'app-header-internal',
  templateUrl: './header-internal.component.html',
  styleUrls: ['./header-internal.component.scss'],
})
export class HeaderInternalComponent {

  constructor(private allServices: AllServices) {}

}
