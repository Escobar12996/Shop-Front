import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Component, Input, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { AllServices } from 'src/app/services/allServices.service';
import { environment } from 'src/assets/environments/environment';

@Component({
  selector: 'app-card-product',
  templateUrl: './card-product.component.html',
  styleUrls: ['./card-product.component.scss'],
})
export class CardProductComponent implements OnInit {
  @Input() product: any;

  image: string | undefined = undefined;

  constructor() {}

  ngOnInit(): void {
    this.image = environment.apiUrl + this?.product?.images[0]?.image;
  }
}
