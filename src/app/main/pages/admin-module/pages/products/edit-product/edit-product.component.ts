import { HttpClient, HttpHeaders } from '@angular/common/http';
import {
  Component,
  Input,
  OnChanges,
  OnInit,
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

  sendCategory() {
  /*  this.loginForm.markAllAsTouched();
    if (this.loginForm.invalid) {
      return;
    }

    const url = `http://192.168.217.128:8000/api/administration/newProduct`;

    let headers = new HttpHeaders({
      Accept: 'application/json',
      Authorization:
        'Bearer' + this.alservices.loginService.getProfile()?.token,
    });

    let formData: FormData = new FormData();
    formData.append('name', '' + this.loginForm.controls.name.value);
    if (this.productFile.length > 0) {
      for (var i = 0; i < this.productFile.length; i++) {
        formData.append('images[]', this.productFile[i]);
      }
    }
    if (this.loginForm.controls.category_id.value !== null) {
      formData.append(
        'category_id',
        '' + this.loginForm.controls.category_id.value
      );
    }

    formData.append(
      'description',
      '' + this.loginForm.controls.description.value
    );

    this.http
      .post(url, formData, { headers: headers })
      .subscribe((response) => {
        console.log(response);
      });*/
  }
}
