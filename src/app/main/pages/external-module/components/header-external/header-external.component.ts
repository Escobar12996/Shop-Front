import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { AllServices } from 'src/app/services/allServices.service';

@Component({
  selector: 'app-header-external',
  templateUrl: './header-external.component.html',
  styleUrls: ['./header-external.component.scss'],
})
export class HeaderExternalComponent implements OnInit {
  categories: any = [];
  constructor(private alservices: AllServices, private http: HttpClient) {}

  ngOnInit(): void {
    this.alservices.loadPageAdd();
    const url = `http://192.168.214.131:8000/api/getCategoriesMenu`;
    let headers = new HttpHeaders({
      Accept: 'application/json',
      'Content-Type': 'application/json',
    });
    this.http.get(url, { headers: headers }).subscribe((response: any) => {
      this.categories = response.filter(
        (value: any) => value.category_id === null
      );

      response.forEach((value: any) => {
        if (value.category_id !== null) {
          let index = this.categories.findIndex(
            (find: any) => find.id === value.category_id
          );
          if (this.categories[index].subcategories) {
            this.categories[index].subcategories.push(value);
          } else {
            let object = this.categories[index];
            object = Object.assign(
              { subcategories: [value], view: false },
              object
            );
            this.categories[index] = object;
          }
        }
      });

      this.alservices.loadPageDis();
    });
  }
  disableEnableViewCategory(category: any) {
    this.categories.forEach((element: any) => {
      if (element.id === category.id) {
        element.view = !element.view;
      } else {
        element.view = false;
      }
    });
  }
}
