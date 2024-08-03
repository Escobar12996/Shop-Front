import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { Category, Product } from 'api/models';
import { CategoryInternalService, ProductInternalService } from 'api/services';
import { AllServices } from 'src/app/services/allServices.service';
import { AllEvents } from '../../components/models/models';

@Component({
  selector: 'app-product',
  templateUrl: './product.component.html',
  styleUrls: ['./product.component.scss'],
})
export class ProductComponent implements OnInit {
  public categoryId!: number;
  public products!: Product[];
  public categories!: Category[];
  public productelect!: Product | undefined;
  public productFormBoolean: boolean = false;

  categoryForm: FormGroup;

  constructor(
    public allService: AllServices,
    private activatedRoute: ActivatedRoute,
    private productInternalService: ProductInternalService,
    private categoryInternalService: CategoryInternalService,
    private fb: FormBuilder
  ) {
    this.categoryForm = this.fb.group({
      category: [''],
    });
  }

  ngOnInit(): void {
    this.allService.loadPageAdd();
    this.categoryId = this.activatedRoute.snapshot.params['idCategory'];
    this.getAllCategories();

    if (this.categoryId) {
      this.categoryForm.get('category')?.setValue(this.categoryId);
      this.getProductsForCategory();
    }

    this.allService.loadPageDisable();
  }

  categoryChange() {
    this.categoryId = parseInt(this.categoryForm.get('category')?.value);
    this.getProductsForCategory();
  }

  private getProductsForCategory() {
    this.allService.loadPageAdd();
    this.productInternalService
      .getProductsForCategoryId({ id: this.categoryId })
      .subscribe({
        next: (products) => {
          this.products = products;
        },
        error: (error) => {
          console.error(error);
          this.allService.loadPageDisable();
        },
        complete: () => {
          this.allService.loadPageDisable();
        },
      });
  }

  private getAllCategories() {
    this.allService.loadPageAdd();
    this.categoryInternalService.getAllCategoriesMin().subscribe({
      next: (categories) => {
        this.categories = categories;
      },
      error: (error) => {
        console.error(error);
        this.allService.loadPageDisable();
      },
      complete: () => {
        if (!this.categoryId) {
          this.categoryForm.get('category')?.setValue(this.categories[0].id);
          this.categoryId = this.categories[0]?.id ?? 0;
          this.getProductsForCategory();
        }

        this.allService.loadPageDisable();
      },
    });
  }

  public getSelectedCategory() {
    return this?.categories?.find(
      (category) =>
        category.id === parseInt(this.categoryForm.get('category')?.value)
    )?.name;
  }

  newProduct() {
    this.productFormBoolean = true;
  }

  eventController(event: AllEvents) {
    switch (event.action) {
      case 'UPDATE':
        this.getProductsForCategory();
        this.productFormBoolean = false;
        this.productelect = undefined;
        break;
      case 'CLOSE':
        this.productFormBoolean = false;
        this.productelect = undefined;
        break;
      case 'CLICK':
        if (!event.product) return;
        this.productelect = event.product;
        this.productFormBoolean = true;
        break;
    }
  }
}
