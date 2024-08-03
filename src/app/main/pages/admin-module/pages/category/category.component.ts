import { Component, OnInit } from '@angular/core';
import { Category } from 'api/models';
import { CategoryInternalService } from 'api/services';
import { AllServices } from 'src/app/services/allServices.service';
import { AllEvents } from '../../components/models/models';

@Component({
  selector: 'app-category',
  templateUrl: './category.component.html',
  styleUrls: ['./category.component.scss'],
})
export class CategoryComponent implements OnInit {
  public categoryList: Category[] = [];
  public categorySelect!: Category | undefined;
  public categoryFormBoolean: boolean = false;

  constructor(
    private allServices: AllServices,
    private categoryInternalService: CategoryInternalService
  ) {}

  ngOnInit(): void {
    this.loadCategories();
  }

  private loadCategories() {
    this.allServices.loadPageAdd();
    this.categoryInternalService.getAllCategoriesMin().subscribe({
      next: (categories) => {
        this.categoryList = categories;
      },
      error: (error) => {
        console.error(error);
        this.allServices.loadPageDisable();
      },
      complete: () => {
        this.allServices.loadPageDisable();
      },
    });
  }

  eventController(event: AllEvents) {
    switch (event.action) {
      case 'UPDATE':
        this.loadCategories();
        this.categoryFormBoolean = false;
        this.categorySelect = undefined;
        break;
      case 'CLOSE':
        this.categoryFormBoolean = false;
        this.categorySelect = undefined;
        break;
      case 'CLICK':
        if (!event.category) return;
        this.categorySelect = event.category;
        this.categoryFormBoolean = true;
        break;
    }
  }

  newCategory() {
    this.categoryFormBoolean = true;
  }
}
