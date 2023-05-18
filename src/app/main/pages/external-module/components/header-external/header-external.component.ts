import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { Category } from 'api/models';
import { CategoryService } from 'api/services';
import { AllServices } from 'src/app/services/allServices.service';

export interface CategoryMenu extends Category {
  subCategories?: Category[],
  view?: boolean,
}

@Component({
  selector: 'app-header-external',
  templateUrl: './header-external.component.html',
  styleUrls: ['./header-external.component.scss'],
})
export class HeaderExternalComponent implements OnInit {

  categories: CategoryMenu[] = [];
  constructor(private alservices: AllServices, private categoriesMenu: CategoryService) { }

  ngOnInit(): void {
    this.alservices.loadPageAdd();

    this.categoriesMenu.getCategoriesMenu({
      Accept: 'application/json',
      'Content-Type': 'application/json',
    }).subscribe((categories: Category[]) => {
      this.categories = categories.filter(
        (category: Category) => category.category_id === null
      ).map((category: Category) => {
        let menu: CategoryMenu = {
          ...category,
          subCategories: categories.filter(
            (subCategory: Category) => subCategory.category_id === category.id
          )
        }
        return menu;
      });
    })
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
