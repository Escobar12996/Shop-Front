import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Component, OnInit, ViewChild } from '@angular/core';
import { AllServices } from 'src/app/services/allServices.service';
import { NewCategoryComponent } from './new-category/new-category.component';
import { CategoryService } from 'api/services/category.service';
import { Category } from 'api/models';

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
    this.alservices.loadPageAdd();
    this.categoryService.newGetCategories().subscribe((categories: Category[]) => {
      this.categories = categories;
      this.alservices.loadPageDisable();
    });
  }

  categorySelect(newCategory: boolean, id: number | undefined) {
    this.appNewCategory?.changeMode(newCategory, id);
  }

  onchangeNewCategory(event: any) {
    this.loadCategories();
  }
}
