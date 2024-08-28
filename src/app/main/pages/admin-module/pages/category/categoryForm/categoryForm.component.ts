import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { Category } from 'api/models';
import { CategoryInternalService } from 'api/services';
import { AllEvents, FileBase64 } from '../../../components/models/models';
import { AllServices } from 'src/app/services/allServices.service';

@Component({
  selector: 'app-categoryForm',
  templateUrl: './categoryForm.component.html',
  styleUrls: ['./categoryForm.component.scss'],
})
export class CategoryFormComponent implements OnInit {
  @Input() category!: Category | undefined;
  @Output() closeModal: EventEmitter<AllEvents> = new EventEmitter();

  public categoryForm: FormGroup = new FormGroup({
    name: new FormControl('', [Validators.required]),
    description: new FormControl('', [Validators.required]),
    imageControl: new FormControl(''),
  });

  private file64: FileBase64 = {
    data: '',
    type: '',
  };

  constructor(
    private categoryInternalService: CategoryInternalService,
    public allServices: AllServices
  ) {}

  ngOnInit(): void {
    this.loadCategory();
  }

  loadCategory() {
    if (!this.category?.id) return;

    this.allServices.loadPageAdd();
    this.categoryInternalService
      .getCategory({ id: this.category.id })
      .subscribe({
        next: (category) => {
          this.category = category as Category;
          this.clearCategory();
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

  categorySumbit() {
    this.categoryForm.markAllAsTouched();

    if (this.categoryForm.invalid) {
      return;
    }
    this.allServices.loadPageAdd();

    if (this?.category?.id) {
      this.updateCategory();
    } else {
      this.registerCategory();
    }
  }

  registerCategory() {
    this.categoryInternalService
      .registerCategory({
        body: {
          name: this.categoryForm.controls['name'].value,
          description: this.categoryForm.controls['description'].value,
          image: this.file64.data.length > 0 ? this.file64 : undefined,
        },
      })
      .subscribe({
        next: (categories) => {},
        error: (error) => {
          console.error(error);
          this.allServices.loadPageDisable();
        },
        complete: () => {
          this.clearCategory();
          this.allServices.loadPageDisable();
          this.closeModal.emit({ action: 'UPDATE' });
        },
      });
  }

  updateCategory() {
    if (this.category?.id) {
      this.categoryInternalService
        .updateCategory({
          body: {
            id: this.category.id,
            name: this.categoryForm.controls['name'].value,
            description: this.categoryForm.controls['description'].value,
            image: this.file64.data.length > 0 ? this.file64 : undefined,
          },
        })
        .subscribe({
          next: (categories) => {},
          error: (error) => {
            console.error(error);
            this.allServices.loadPageDisable();
          },
          complete: () => {
            this.clearCategory();
            this.allServices.loadPageDisable();
            this.closeModal.emit({ action: 'UPDATE' });
          },
        });
    }
  }

  async convertToBase64(event: any) {
    const file = event.target.files[0];
    try {
      this.file64 = await this.allServices.filesServices.convertToBase64(file);
    } catch (error) {
      console.error(error);
    }
  }

  clearCategory() {
    this.file64 = {
      data: '',
      type: '',
    };
    if (this.category?.id) {
      this.categoryForm.reset(this.category);
    } else if (!this.category?.id) {
      this.categoryForm.reset();
    }
  }

  hasError(control: string) {
    return (
      this.categoryForm.controls[control].touched &&
      this.categoryForm.controls[control].invalid
    );
  }

  close() {
    this.closeModal.emit({ action: 'CLOSE' });
  }
}
