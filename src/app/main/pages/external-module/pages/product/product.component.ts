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
  imageNumber: number = 0;
  productUrl: string = '';
  product: any = undefined;

  constructor(
    private activatedRoute: ActivatedRoute,
    private alservices: AllServices,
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
    const url = `http://127.0.0.1:8000/api/product/` + this.productUrl;
    let headers = new HttpHeaders({
      Accept: 'application/json',
      'Content-Type': 'application/json',
    });
    this.http.get(url, { headers: headers }).subscribe((response: any) => {
      this.loading = true;
      this.product = response;
      console.log(this.product);
    });
  }

  nextPrevious(next: boolean) {
    let number = this.imageNumber;
    if (next) {
      number++;
      if (number >= this.product.images.length){
        number = 0;
      }
    } else {
      number--;
      if (number < 0){
        number = this.product.images.length - 1;
      }
    }
    this.imageNumber = number;
  }
}
