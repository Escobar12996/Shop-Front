import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { CategoryService, ProductService } from 'api/services';
import { AllServices } from 'src/app/services/allServices.service';

@Component({
  selector: 'app-new-product',
  templateUrl: './new-product.component.html',
  styleUrls: ['./new-product.component.scss'],
})
export class NewProductComponent implements OnInit {
  loginForm = new FormGroup({
    name: new FormControl('', [Validators.required]),
    description: new FormControl('', [Validators.required]),
    category_id: new FormControl(''),
    imageControl: new FormControl(''),
  });

  private categoryFile: any = null;
  public categories: any = [];

  constructor(private alservices: AllServices, private http: HttpClient, private productService: ProductService,
    private categoryService: CategoryService) { }

  ngOnInit(): void {
    this.categoryService.newGetCategories().subscribe((response) => {
      this.categories = response;
    });
  }

  fileChange(event: any) {
    let fileList: FileList = event.target.files;
    if (fileList.length > 0) {
      this.categoryFile = fileList;
    }
  }

  sendCategory() {
    this.loginForm.markAllAsTouched();
    if (this.loginForm.invalid) {
      return;
    }

    let newProduct = {
      ... this.loginForm.getRawValue(),
      name:''+ this.loginForm.getRawValue().name,
      description:''+ this.loginForm.getRawValue().description,
      category_id: parseInt(''+this.loginForm.getRawValue().category_id),
      'images[]': [] as File[],
    }

    if (this.categoryFile.length > 0) {
      for (var i = 0; i < this.categoryFile.length; i++) {
        newProduct['images[]'].push(this.categoryFile[i]);
      }
    }



    
    this.productService.newProduct$FormData({ body: newProduct}).subscribe({
      next: (response: any) => {

      },
      error: (err) => {
        console.error('There was an error: ', err);
        this.alservices.loadPageDisable();
      },
    });


    const url = `http://192.168.217.128:8000/api/administration/newProduct`;

    let headers = new HttpHeaders({
      Accept: 'application/json',
      Authorization:
        'Bearer' + this.alservices.loginService.getProfile()?.token,
    });

    let formData: FormData = new FormData();
    formData.append('name', '' + this.loginForm.controls.name.value);
    if (this.categoryFile.length > 0) {
      for (var i = 0; i < this.categoryFile.length; i++) {
        formData.append('images[]', this.categoryFile[i]);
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
      });
  }
}
