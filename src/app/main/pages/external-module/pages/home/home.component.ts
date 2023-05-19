import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { Product } from 'api/models';
import { ProductService } from 'api/services';
import { AllServices } from 'src/app/services/allServices.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {

  newProducts: Product[] = [];

  constructor(private alservices: AllServices, private http: HttpClient, private productsService: ProductService) { }

  ngOnInit(): void {
    this.alservices.loadPageAdd();

    this.productsService.getNewsProduct().subscribe((products: Product[]) => {
      this.newProducts = products;
      this.alservices.loadPageDisable()
    })
  }

}
