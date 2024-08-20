import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import {
  FormGroup,
  FormControl,
  Validators,
  FormArray,
  FormBuilder,
} from '@angular/forms';
import { Category, Product } from 'api/models';
import { CategoryInternalService, ProductInternalService } from 'api/services';
import { AllEvents, FileBase64 } from '../../../components/models/models';
import { AllServices } from 'src/app/services/allServices.service';

@Component({
  selector: 'app-productForm',
  templateUrl: './productForm.component.html',
  styleUrls: ['./productForm.component.scss'],
})
export class ProductFormComponent implements OnInit {
  @Input() product!: Product | undefined;
  @Output() closeModal: EventEmitter<AllEvents> = new EventEmitter();
  public loadJsonBoolean: boolean = false;
  public productForm: FormGroup;

  private file64: FileBase64[] = [];
  public categoryList: Category[] = [];

  constructor(
    private productInternalService: ProductInternalService,
    private categoryInternalService: CategoryInternalService,
    public allServices: AllServices,
    private fb: FormBuilder
  ) {
    this.productForm = this.fb.group({
      name: new FormControl('', [Validators.required]),
      description: new FormControl('', [Validators.required]),
      imageControl: new FormControl('', [Validators.required]),
      category_id: new FormControl('', [Validators.required]),
    });
  }

  ngOnInit(): void {
    this.getAllCategories();
    this.loadProduct();
  }

  loadProduct() {
    if (!this.product?.id) return;

    this.allServices.loadPageAdd();
    this.productInternalService
      .getEditProduct({ id: this.product.id })
      .subscribe({
        next: (product) => {
          this.product = product as Product;
          this.clearProduct();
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

  private getAllCategories() {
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

  productSubmit() {
    this.productForm.markAllAsTouched();

    if (this.productForm.invalid) {
      return;
    }
    this.allServices.loadPageAdd();
    this.updateProduct();
    this.registerProduct();
  }

  registerProduct() {
    if (this.product?.id) {
      return;
    }
    let form = this.productForm.getRawValue();
    this.productInternalService
      .newProduct({
        body: {
          name: form.name,
          description: form.description,
          images: this.file64,
          category_id: form.category_id,
        },
      })
      .subscribe({
        next: (product) => {},
        error: (error) => {
          console.error(error);
          this.allServices.loadPageDisable();
        },
        complete: () => {
          this.clearProduct();
          this.allServices.loadPageDisable();
          this.closeModal.emit({ action: 'UPDATE' });
        },
      });
  }

  updateProduct() {
    if (!this.product?.id) {
      return;
    }
    let form = this.productForm.getRawValue();
    this.productInternalService
      .editProduct({
        id: this.product.id,
        body: {
          name: form.name,
          description: form.description,
          category_id: form.category_id,
          images: this.file64 ?? undefined,
        },
      })
      .subscribe({
        next: (product) => {},
        error: (error) => {
          console.error(error);
          this.allServices.loadPageDisable();
        },
        complete: () => {
          this.clearProduct();
          this.allServices.loadPageDisable();
          this.closeModal.emit({ action: 'UPDATE' });
        },
      });
  }

  async convertToBase64(event: any) {
    const files: File[] = Array.from(event.target.files);
    console.log(files);

    try {
      for (const file of files) {
        const file64 = await this.allServices.filesServices.convertToBase64(file);
        if (this.file64.length < 5) {
          this.file64.push(file64);
        } else {
          this.file64.splice(0, 1);
          this.file64.push(file64);
        }
        console.log(this.file64)
      }
    } catch (error) {
      console.error(error);
    }
  }


  clearProduct() {
    this.file64 = [];
    if (this.product?.id) {
      this.productForm.reset(this.product);
      this.productForm.controls['imageControl'].clearValidators();
      this.productForm.controls['imageControl'].updateValueAndValidity();
    } else if (!this.product?.id) {
      this.productForm.reset();
      this.productForm.controls['imageControl'].setValidators([
        Validators.required,
      ]);
      this.productForm.controls['imageControl'].updateValueAndValidity();
    }
  }

  hasError(control: string) {
    return (
      this.productForm.controls[control].touched &&
      this.productForm.controls[control].invalid
    );
  }

  public getSelectedCategory() {
    return this?.categoryList?.find(
      (category) =>
        category.id === parseInt(this.productForm.get('category_id')?.value)
    )?.name;
  }

  close() {
    this.closeModal.emit({ action: 'CLOSE' });
  }
}
