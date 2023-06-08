import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Component, OnInit, ViewChild } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { AllServices } from 'src/app/services/allServices.service';
import { EditProductComponent } from './edit-product/edit-product.component';
import { CategoryService, ProductService } from 'api/services';
import { Category, Product } from 'api/models';
import { environment } from 'src/assets/environments/environment';

@Component({
  selector: 'app-product',
  templateUrl: './product.component.html',
  styleUrls: ['./product.component.scss'],
})
export class ProductComponent implements OnInit {
  @ViewChild('editProductComponent') editProductComponent:
    | EditProductComponent
    | undefined;
  categories: Category[] = [];
  products: Product[] = [];
  newProduct: boolean = true;
  productSelected: number = 0;

  public enviromentUrl = environment.apiUrl;
  formFind = new FormGroup({
    category_id: new FormControl(0),
  });

  constructor(
    private alservices: AllServices,
    private productService: ProductService,
    private categoryService: CategoryService
  ) {}

  ngOnInit(): void {
    this.formFind.get('category_id')?.valueChanges.subscribe((value) => {
      if (value) {
        this.productService.getProductsForEdit({id: value}).subscribe((response: Product[]) => {
          this.products = response;
        });
      }
    });

    this.categoryService.newGetCategories().subscribe((response) => {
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

  editProduct(event: number){
    this.newProduct = false;
    this.productSelected = event;
  }
}
