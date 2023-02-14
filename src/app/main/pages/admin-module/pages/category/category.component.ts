import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { AllServices } from 'src/app/services/allServices.service';

@Component({
  selector: 'app-category',
  templateUrl: './category.component.html',
  styleUrls: ['./category.component.scss'],
})
export class CategoryComponent implements OnInit {
  loginForm = new FormGroup({
    name: new FormControl(null, [Validators.required]),
    imageControl: new FormControl(null, [Validators.required]),
    description: new FormControl(null, [Validators.required]),
    category_id: new FormControl(null, ),
  });

  private categoryFile: any = null;

  constructor(private alservices: AllServices, private http: HttpClient) {}

  ngOnInit(): void {}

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

    const url = `http://localhost:8000/api/administration/newCategory`;

    let headers = new HttpHeaders({
      Accept: 'application/json',
     // 'Content-Type': 'multipart/form-data',
      Authorization:
        'Bearer' + this.alservices.loginService.getProfile()?.token,
    });

    let formData: FormData = new FormData();
    formData.append('name', 'hola' + this.loginForm.controls.name.value);
    formData.append('image', this.categoryFile);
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
