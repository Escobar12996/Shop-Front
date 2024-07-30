import { Component, OnInit } from '@angular/core';
import { AllServices } from 'src/app/services/allServices.service';
import { CategoryService } from 'api/services/category.service';
import { Category } from 'api/models';
import { AllEvents } from '../../components/models/allEvents';

@Component({
  selector: 'app-category',
  templateUrl: './category.component.html',
  styleUrls: ['./category.component.scss'],
})
export class CategoryComponent implements OnInit {
  public categories: Category[] = [];
  public categoryModalBoolean: boolean = false;

  constructor(
    private alservices: AllServices,
    private categoryService: CategoryService
  ) {}

  ngOnInit(): void {
    this.loadCategories();
  }

  loadCategories() {
    this.alservices.loadPageAdd();
    this.categoryService
      .newGetCategories()
      .subscribe((categories: Category[]) => {
        this.categories = categories;
        this.alservices.loadPageDisable();
      });
  }

  eventsController(event: AllEvents) {
    console.log(event);
    switch (event.action) {
      case 'NEW':
        this.categoryModalBoolean = true;
        break;
    }
  }
}
