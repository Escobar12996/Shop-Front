import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { AllServices } from 'src/app/services/allServices.service';

@Component({
  selector: 'app-product-external',
  templateUrl: './product.component.html',
  styleUrls: ['./product.component.scss'],
})
export class ProductComponent implements OnInit {
  loading: boolean = false;
  productUrl: string = '';
  product: any = undefined;

  constructor(
    private activatedRoute: ActivatedRoute,
    private allservices: AllServices,
    private http: HttpClient
  ) {}

  ngOnInit(): void {
    this.productUrl = this.activatedRoute.snapshot.params['urlProduct'];
    this.loadPage();

    this.activatedRoute.paramMap.subscribe((params) => {
      this.productUrl = '' + params.get('urlProduct');
      this.loadPage();
    });
  }

  loadPage() {
    this.allservices.loadPageAdd();
    const url = `http://192.168.217.128:8000/api/product/` + this.productUrl;
    let headers = new HttpHeaders({
      Accept: 'application/json',
      'Content-Type': 'application/json',
    });
    this.http.get(url, { headers: headers }).subscribe((response: any) => {
      this.allservices.loadPageDisable();
      this.loading = true;
      this.product = response;
      console.log(this.product);
    });
  }
}
