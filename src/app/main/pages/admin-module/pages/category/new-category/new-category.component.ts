import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Category } from 'api/models';
import { ProductService } from 'api/services';
import { CategoryService } from 'api/services/category.service';
import { Observable } from 'rxjs';
import { AllServices } from 'src/app/services/allServices.service';
import { environment } from 'src/assets/environments/environment';

@Component({
  selector: 'app-new-category',
  templateUrl: './new-category.component.html',
  styleUrls: ['./new-category.component.scss'],
})
export class NewCategoryComponent implements OnInit {
  categoryForm = new FormGroup({
    name: new FormControl('', [Validators.required]),
    description: new FormControl('', [Validators.required]),
    category_id: new FormControl(0),
    imageControl: new FormControl(''),
    changeCategoryUrl: new FormControl(false),
  });

  public enviromentUrl = environment.apiUrl;
  private categoryFile: File | undefined;
  public categories: Category[] = [];
  public newCategory: boolean = true;
  private categorySelect: number | undefined;
  public category: Category | undefined;

  @Output() changeEmit: EventEmitter<any> = new EventEmitter();

  constructor(
    private alservices: AllServices,
    private categoryService: CategoryService,
    private productService: ProductService,
  ) { }

  ngOnInit(): void {
    this.alservices.loadPageAdd();
    this.loadCategories();
  }

  loadCategories() {
    this.categoryService
      .newCategoryGetCategoriesSelect()
      .subscribe((response: Category[]) => {
        this.categories = [{ id: 0, name: 'Vacio', description: '', url: '' }, ...response];
        this.alservices.loadPageDisable();
      });
  }

  fileChange(event: any) {
    let fileList: FileList = event.target.files;
    if (fileList.length > 0) {
      this.categoryFile = fileList[0];
    }
  }

  sendCategory() {
    this.categoryForm.markAllAsTouched();
    if (this.categoryForm.invalid) {
      return;
    }
    this.alservices.loadPageAdd();

    let formValue = this.categoryForm.getRawValue();
    let callToSend: Observable<any>;
    const bodyToSend = {
      name: formValue.name ?? '',
      updateUrl: formValue.changeCategoryUrl ? 'true' : 'false',
      image: formValue.imageControl ? this.categoryFile : undefined,
      description: formValue.description ?? '',
      category_id:
        formValue.category_id !== null && formValue.category_id !== 0
          ? formValue.category_id
          : undefined,
    };

    if (bodyToSend.category_id === undefined) {
      delete bodyToSend['category_id'];
    }

    if (this.newCategory) {
      callToSend = this.categoryService.registerCategory$FormData({
        body: bodyToSend,
      });
    } else if (this.categorySelect && !this.newCategory) {
      callToSend = this.categoryService.editCategory$FormData({
        id: this.categorySelect,
        body: bodyToSend,
      });
    } else {
      return;
    }

    callToSend.subscribe({
      next: (response: any) => {
        if (response.created) {
          this.loadCategories();
          this.changeMode(false, response.created.id, true);
          this.changeEmit.emit(true);
        } else if (response.update) {
          this.loadCategories();
          this.changeMode(false, response.update.id, true);
          this.changeEmit.emit(true);
        }
        this.alservices.loadPageDisable();
      },
      error: (err) => {
        console.error('There was an error: ', err);
        this.alservices.loadPageDisable();
      },
    });
  }

  changeMode(newCategory: boolean, categoryId?: number, forceUpdate = false) {

    if (this.categorySelect === categoryId && !forceUpdate) {
      return;
    }
    this.alservices.loadPageAdd();
    this.newCategory = newCategory;
    this.categorySelect = categoryId;

    if (this.newCategory) {
      this.categoryForm.reset({ category_id: 0 });
      this.category = undefined;
      this.alservices.loadPageDisable();
    } else if (!this.newCategory && this.categorySelect) {
      this.categoryService
        .getEditCategory({ id: this.categorySelect })
        .subscribe((response: Category) => {
          this.category = response;
          this.categoryForm.reset({
            ...response,
            category_id: response?.category_id
              ? response.category_id
              : 0,
          });
          this.alservices.loadPageDisable();
        });
    }
  }

  deleteImage() {
    if (!this.newCategory && this.categorySelect) {
      this.alservices.loadPageAdd();
      this.categoryService
        .deleteCategoryImage({ id: this.categorySelect })
        .subscribe({
          next: (response) => {
            if (response.update) {
              this.loadCategories();
              this.changeMode(false, this.categorySelect, true);
              this.changeEmit.emit(true);
            }
            this.alservices.loadPageDisable();
          },
          error: (err) => {
            console.error('There was an error: ', err);
            this.alservices.loadPageDisable();
          },
        });
    }
  }
}
