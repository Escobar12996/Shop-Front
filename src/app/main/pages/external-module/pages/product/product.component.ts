import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductService } from 'api/services';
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
    private productsService: ProductService
  ) { }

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

    this.productsService.externalProduct({ url: this.productUrl }).subscribe({
      next: (response) => {
        this.allservices.loadPageDisable();
        this.loading = true;
        this.product = response;
      },
      error: (err) => {
        console.error('There was an error: ', err);
        this.allservices.loadPageDisable();
      },
    });
  }
}
