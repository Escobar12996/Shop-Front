import { HttpClient, HttpHeaders } from '@angular/common/http';
import {
  Component,
  Input,
  OnChanges,
  OnInit,
  SimpleChanges,
} from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { AllServices } from 'src/app/services/allServices.service';

@Component({
  selector: 'app-edit-product',
  templateUrl: './edit-product.component.html',
  styleUrls: ['./edit-product.component.scss'],
})
export class EditProductComponent implements OnInit, OnChanges {
  loginForm = new FormGroup({
    name: new FormControl(null, [Validators.required]),
    description: new FormControl(null, [Validators.required]),
    category_id: new FormControl(null),
    imageControl: new FormControl(null),
  });

  @Input() productId: number = 0;
  private categoryFile: any = null;
  public categories: any = [];

  constructor(private alservices: AllServices, private http: HttpClient) {}

  ngOnInit(): void {
    const url = `http://192.168.214.131:8000/api/administration/newProduct/getCategories`;
    let headers = new HttpHeaders({
      Accept: 'application/json',
      'Content-Type': 'application/json',
    });
    this.http.get(url, { headers: headers }).subscribe((response: any) => {
      console.log(response);
      this.categories = response;
    });
  }

  ngOnChanges(changes: SimpleChanges): void {
    console.log(this.productId)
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

    const url = `http://192.168.214.131:8000/api/administration/newProduct`;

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
