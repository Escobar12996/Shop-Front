import { Component, OnInit } from '@angular/core';
import { AllServices } from 'src/app/services/allServices.service';

@Component({
  selector: 'app-header-internal',
  templateUrl: './headerInternal.component.html',
  styleUrls: ['./headerInternal.component.scss'],
})
export class HeaderInternalComponent {

  constructor(private allServices: AllServices) {}

}
