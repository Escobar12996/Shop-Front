import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Component, OnInit, ViewChild } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { AllServices } from 'src/app/services/allServices.service';
import { EditProductComponent } from './edit-product/edit-product.component';

@Component({
  selector: 'app-product',
  templateUrl: './product.component.html',
  styleUrls: ['./product.component.scss'],
})
export class ProductComponent implements OnInit {
  @ViewChild('editProductComponent') editProductComponent:
    | EditProductComponent
    | undefined;
  categories: any[] = [];
  products: any[] = [];
  newProduct: boolean = true;
  productSelected: number = 0;

  formFind = new FormGroup({
    category_id: new FormControl(''),
  });

  constructor(private alservices: AllServices, private http: HttpClient) {}

  ngOnInit(): void {
    this.formFind.get('category_id')?.valueChanges.subscribe((value) => {
      if (value) {
        const url =
          `http://192.168.217.128:8000/api/administration/products/` + value;
        let headers = new HttpHeaders({
          Accept: 'application/json',
          'Content-Type': 'application/json',
        });
        this.http.get(url, { headers: headers }).subscribe((response: any) => {
          this.products = response;
        });
      }
    });

    const url = `http://192.168.217.128:8000/api/administration/newProduct/getCategories`;
    let headers = new HttpHeaders({
      Accept: 'application/json',
      'Content-Type': 'application/json',
    });
    this.http.get(url, { headers: headers }).subscribe((response: any) => {
      console.log(response);
      this.categories = response;
      this.formFind.reset({
        category_id: this.categories[0].id,
      });
    });
  }

  changeMode(newProduct: boolean, id: number) {
    this.newProduct = newProduct;
    this.productSelected = id;
  }
}
