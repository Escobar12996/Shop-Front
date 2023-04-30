import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Component, EventEmitter, OnInit, Output } from '@angular/core';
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
    category_id: new FormControl('undefined'),
    imageControl: new FormControl(null),
    changeImageUrl: new FormControl(false),
  });

  private categoryFile: any = null;
  public categories: any = [];
  public newCategory: boolean = true;
  private categorySelect: number | undefined;
  public category: any;

  @Output() changeEmit: EventEmitter<any> = new EventEmitter();

  constructor(private alservices: AllServices, private http: HttpClient) { }

  ngOnInit(): void {
    this.loadCategories();
  }

  loadCategories() {
    const url = `http://192.168.217.128:8000/api/administration/newCategory/getCategories`;
    let headers = new HttpHeaders({
      Accept: 'application/json',
      'Content-Type': 'application/json',
    });
    this.http.get(url, { headers: headers }).subscribe((response: any) => {
      this.categories = [{ id: undefined, name: 'Vacio' }, ...response];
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

    if (this.newCategory) {
      url = `http://192.168.217.128:8000/api/administration/newCategory`;
    } else if (this.categorySelect && !this.newCategory) {
      url = `http://192.168.217.128:8000/api/administration/categoryEdit/${this.categorySelect}`;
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

    if (!this.newCategory) {
      formData.append('updateUrl', this.loginForm.controls.changeImageUrl.value ? 'true' : 'false');
    }
    if (this.categoryFile) {
      formData.append('image', this.categoryFile);
    }
    if (this.loginForm.controls.category_id.value && this.loginForm.controls.category_id.value !== 'undefined' && this.loginForm.controls.category_id.value !== 'null') {
      console.log(this.loginForm.controls.category_id.value)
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
      .subscribe((response: any) => {
        console.log(response)
        if (response.created) {
          this.loadCategories();
          this.changeMode(false, response.created.id, true)
          this.changeEmit.emit(true);
        } else if (response.update) {
          this.loadCategories();
          this.changeMode(false, response.update.id, true)
          this.changeEmit.emit(true);
        }

      });
  }

  changeMode(newCategory: boolean, categoryId?: number, forceUpdate = false) {
    if (this.categorySelect === categoryId && !forceUpdate) {
      console.log('no load')
      return;
    }
    console.log('load')
    this.newCategory = newCategory;
    this.categorySelect = categoryId;

    if (this.newCategory) {
      this.loginForm.reset({category_id: 'undefined'});
      this.category = undefined;
    } else if (!this.newCategory && this.categorySelect) {

      const url = `http://192.168.217.128:8000/api/administration/categoryEdit/${this.categorySelect}`;
      let headers = new HttpHeaders({
        Accept: 'application/json',
        'Content-Type': 'application/json',
      });
      this.http.get(url, { headers: headers }).subscribe((response: any) => {
        this.category = response;
        this.loginForm.reset({ ...response, category_id: response.category_id ? response.category_id : 'undefined' });
      });
    }
  }

  deleteImage() {
    if (!this.newCategory && this.categorySelect) {
      const url = `http://192.168.217.128:8000/api/administration/categoryDeleteImage/${this.categorySelect}`;
      let headers = new HttpHeaders({
        Accept: 'application/json',
        'Content-Type': 'application/json',
      });
      this.http.post(url, { headers: headers }).subscribe((response: any) => {
        if (response.update) {
          this.loadCategories();
          this.changeMode(false, response.update.id, true)
          this.changeEmit.emit(true);
        }
      });
    }
  }
}
