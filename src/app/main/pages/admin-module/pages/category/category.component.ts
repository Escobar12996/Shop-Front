import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Component, OnInit, ViewChild } from '@angular/core';
import { AllServices } from 'src/app/services/allServices.service';
import { NewCategoryComponent } from './new-category/new-category.component';
import { CategoryService } from 'api/services';

@Component({
  selector: 'app-category',
  templateUrl: './category.component.html',
  styleUrls: ['./category.component.scss'],
})
export class CategoryComponent implements OnInit {
  public categories: any = [];
  @ViewChild('appNewCategory') appNewCategory: NewCategoryComponent | undefined;

  constructor(private alservices: AllServices, private http: HttpClient, private categoryService: CategoryService) {}

  ngOnInit(): void {
    this.loadCategories();
  }

  loadCategories() {

    
    const url = `http://192.168.217.128:8000/api/administration/getCategories`;
    let headers = new HttpHeaders({
      Accept: 'application/json',
      'Content-Type': 'application/json',
    });
    this.http.get(url, { headers: headers }).subscribe((response: any) => {
      console.log(response);
      this.categories = response;
    });
  }

  categorySelect(newCategory: boolean, id: number | undefined) {
    this.appNewCategory?.changeMode(newCategory, id);
  }

  onchangeNewCategory(event: any) {
    console.log(event);
    this.loadCategories();
  }
}
