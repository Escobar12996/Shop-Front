import { HttpClient, HttpHeaders } from '@angular/common/http';
import {
  Component,
  EventEmitter,
  Input,
  OnChanges,
  OnInit,
  Output,
  SimpleChanges,
} from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Category, Product } from 'api/models';
import { CategoryService, ProductService } from 'api/services';
import { AllServices } from 'src/app/services/allServices.service';
import { environment } from 'src/assets/environments/environment';

@Component({
  selector: 'app-edit-product',
  templateUrl: './edit-product.component.html',
  styleUrls: ['./edit-product.component.scss'],
})
export class EditProductComponent implements OnInit, OnChanges {
  productForm = new FormGroup({
    name: new FormControl('', [Validators.required]),
    description: new FormControl('', [Validators.required]),
    category_id: new FormControl(0),
    imageControl: new FormControl(''),
  });

  @Output() editProduct: EventEmitter<number> = new EventEmitter();
  @Input() productId: number = 0;
  private productFile: any = null;

  public enviromentUrl = environment.apiUrl;
  public product: Product  | undefined;
  public categories: Category[] = [];

  constructor(private alservices: AllServices,
    private productService: ProductService,
    private categoryService: CategoryService
  ) { }

  ngOnInit(): void {
    this.categoryService.newGetCategories().subscribe((response) => {
      this.categories = response;
    });

    this.productService.getEditProduct({id : this.productId}).subscribe({
      next: (response) => {
        this.productForm.reset(response);
        this.product = response;
        this.product.images = this.product.images.sort((a, b) => a.number - b.number);
      },
      error: (err) => {
        console.error('There was an error: ', err);
        this.alservices.loadPageDisable();
      },
    })
  }

  ngOnChanges(changes: SimpleChanges): void {
    console.log(this.productId)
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

    let newProduct = {
      ... this.productForm.getRawValue(),
      name: '' + this.productForm.getRawValue().name,
      description: '' + this.productForm.getRawValue().description,
      category_id: parseInt('' + this.productForm.getRawValue().category_id),
      'images[]': [] as File[],
    }

    if (this.productFile.length > 0) {
      for (var i = 0; i < this.productFile.length; i++) {
        newProduct['images[]'].push(this.productFile[i]);
      }
    }

    this.productService.editProduct$FormData({id: this.productId, body: newProduct }).subscribe({
      next: (response) => {
        this.editProduct.emit(response.productID);
      },
      error: (err) => {
        console.error('There was an error: ', err);
        this.alservices.loadPageDisable();
      },
    });
  }
}
