import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Product } from 'api/models';
import { ProductExternalService } from 'api/services';
import { AllServices } from 'src/app/services/allServices.service';

@Component({
  selector: 'app-product-external',
  templateUrl: './product.component.html',
  styleUrls: ['./product.component.scss'],
})
export class ProductComponent implements OnInit {
  loading: boolean = true;
  productUrl: string = '';
  product: Product | undefined;

  constructor(
    private activatedRoute: ActivatedRoute,
    private allservices: AllServices,
    private productExternalService: ProductExternalService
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
    this.loading = true
    this.productExternalService
      .getProductByUrl({ url: this.productUrl })
      .subscribe({
        next: (product: Product) => {
          this.product = product;
        },
        error: (error) => {
          console.error(error);
          this.allservices.loadPageDisable();
        },
        complete: () => {
          this.loading = false;
          this.allservices.loadPageDisable();
        },
      });
  }
}
