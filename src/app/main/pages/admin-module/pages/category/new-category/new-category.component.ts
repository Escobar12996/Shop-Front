import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { AllServices } from 'src/app/services/allServices.service';

@Component({
  selector: 'app-new-category',
  templateUrl: './new-category.component.html',
  styleUrls: ['./new-category.component.scss'],
})
export class NewCategoryComponent implements OnInit {

  loginForm = new FormGroup({
    name: new FormControl(null, [Validators.required]),
    description: new FormControl(null, [Validators.required]),
    category_id: new FormControl(null),
    imageControl: new FormControl(null),
    changeImageUrl: new FormControl(false),
  });

  private categoryFile: any = null;
  public categories: any = [];
  public newCategory: boolean = true;
  private categorySelect: number | undefined;
  public category: any;

  constructor(private alservices: AllServices, private http: HttpClient) {}

  ngOnInit(): void {
    const url = `http://127.0.0.1:8000/api/administration/newCategory/getCategories`;
    let headers = new HttpHeaders({
      Accept: 'application/json',
      'Content-Type': 'application/json',
    });
    this.http.get(url, { headers: headers }).subscribe((response: any) => {
      console.log(response);
      this.categories = [{ id: null, name: 'Vacio' }, ...response];
    });
  }

  fileChange(event: any) {
    let fileList: FileList = event.target.files;
    if (fileList.length > 0) {
      this.categoryFile = fileList[0];
    }
  }

  sendCategory() {
    this.loginForm.markAllAsTouched();
    if (this.loginForm.invalid) {
      return;
    }

    let url = null;

    if (this.newCategory){
      url = `http://localhost:8000/api/administration/newCategory`;
    } else if (this.categorySelect && !this.newCategory){
      url = `http://localhost:8000/api/administration/categoryEdit/${this.categorySelect}`;
    } else {
      return;
    }


    let headers = new HttpHeaders({
      Accept: 'application/json',
      Authorization:
        'Bearer' + this.alservices.loginService.getProfile()?.token,
    });

    let formData: FormData = new FormData();
    formData.append('name', '' + this.loginForm.controls.name.value);

    if (!this.newCategory){
      formData.append('updateUrl', this.loginForm.controls.changeImageUrl.value ? 'true': 'false');
    }
    if (this.categoryFile) {
      formData.append('image', this.categoryFile);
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

  changeMode(newCategory: boolean, categoryId?: number) {
    this.newCategory = newCategory;
    this.categorySelect = categoryId;

    console.log(this.newCategory)
    console.log(this.categorySelect)

    if (this.newCategory) {
      this.loginForm.reset();
      this.category = undefined;
    } else if (!this.newCategory && this.categorySelect) {

      const url = `http://127.0.0.1:8000/api/administration/categoryEdit/${this.categorySelect}`;
      let headers = new HttpHeaders({
        Accept: 'application/json',
        'Content-Type': 'application/json',
      });
      this.http.get(url, { headers: headers }).subscribe((response: any) => {
        this.category = response;
        this.loginForm.reset(response);
      });
    }
  }

  deleteImage() {
    if (!this.newCategory && this.categorySelect) {
      const url = `http://127.0.0.1:8000/api/administration/categoryDeleteImage/${this.categorySelect}`;
      let headers = new HttpHeaders({
        Accept: 'application/json',
        'Content-Type': 'application/json',
      });
      this.http.post(url, { headers: headers }).subscribe((response: any) => {
        console.log(response)
      });
    }
  }
}
