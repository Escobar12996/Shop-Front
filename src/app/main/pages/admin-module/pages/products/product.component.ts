import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { AllServices } from 'src/app/services/allServices.service';

@Component({
  selector: 'app-product',
  templateUrl: './product.component.html',
  styleUrls: ['./product.component.scss'],
})
export class ProductComponent implements OnInit {
  categories: any[] = [];

  formFind = new FormGroup({
    category_id: new FormControl(""),
  });

  constructor(private alservices: AllServices, private http: HttpClient) {}

  ngOnInit(): void {
    const url = `http://127.0.0.1:8000/api/administration/newProduct/getCategories`;
    let headers = new HttpHeaders({
      Accept: 'application/json',
      'Content-Type': 'application/json',
    });
    this.http.get(url, { headers: headers }).subscribe((response: any) => {
      console.log(response);
      this.categories = response;
      this.formFind.reset({
        category_id: this.categories[0].id,
      })
    });

    console.log(this.categories[0].id)
  }
}
