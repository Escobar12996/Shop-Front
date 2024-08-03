import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { CategoryService, ProductService } from 'api/services';
import { AllServices } from 'src/app/services/allServices.service';

@Component({
  selector: 'app-new-product',
  templateUrl: './new-product.component.html',
  styleUrls: ['./new-product.component.scss'],
})
export class NewProductComponent implements OnInit {
  productForm = new FormGroup({
    name: new FormControl('', [Validators.required]),
    description: new FormControl('', [Validators.required]),
    category_id: new FormControl(''),
    imageControl: new FormControl(''),
  });

  @Output() editProduct: EventEmitter<{idProduct: number, idCategory: number}> = new EventEmitter();
  private productFile: any = null;
  public categories: any = [];

  constructor(private alservices: AllServices,
    private productService: ProductService,
    private categoryService: CategoryService
  ) { }

  ngOnInit(): void {
    this.alservices.loadPageAdd();
    this.categoryService.newGetCategories().subscribe({
      next: (response) => {
        this.categories = response;
        this.alservices.loadPageDisable();
      },
      error: (err) => {
        console.error('There was an error: ', err);
        this.alservices.loadPageDisable();
      },
    })
  }

  fileChange(event: any) {
    let fileList: FileList = event.target.files;
    if (fileList.length > 0) {
      this.productFile = fileList;
    }
  }

  sendProduct() {
    this.productForm.markAllAsTouched();
    if (this.productForm.invalid) {
      return;
    }

    this.alservices.loadPageAdd();
    let newProduct = {
      ... this.productForm.getRawValue(),
      name: '' + this.productForm.getRawValue().name,
      description: '' + this.productForm.getRawValue().description,
      category_id: parseInt('' + this.productForm.getRawValue().category_id),
      'images[]': [] as File[],
    }

    if (this.productFile?.length > 0) {
      for (var i = 0; i < this.productFile.length; i++) {
        newProduct['images[]'].push(this.productFile[i]);
      }
    }

    this.productService.newProduct$FormData({ body: newProduct }).subscribe({
      next: (response) => {
        this.editProduct.emit({idProduct: parseInt('' + response.productID), idCategory: parseInt('' + this.productForm.getRawValue().category_id)});
        this.alservices.loadPageDisable();
      },
      error: (err) => {
        console.error('There was an error: ', err);
        this.alservices.loadPageDisable();
      },
    });
  }
}
