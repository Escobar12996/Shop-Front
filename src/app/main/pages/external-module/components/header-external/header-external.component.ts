import { Component, OnInit } from '@angular/core';
import { Category } from 'api/models';
import { CategoryExternalService } from 'api/services';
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
  constructor(private alservices: AllServices, private categoryExternalService: CategoryExternalService) { }

  ngOnInit(): void {
    this.alservices.loadPageAdd();

    this.categoryExternalService.getCategoryMenu().subscribe((categories: Category[]) => {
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
      this.alservices.loadPageDisable();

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
