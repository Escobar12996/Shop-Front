import { NgModule, LOCALE_ID } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ReactiveFormsModule } from '@angular/forms';
import { CategoryComponent } from './category.component';
import { NewCategoryComponent } from './new-category/new-category.component';
import { ComponentsInternalModule } from '../../components/components-Internal.module';

@NgModule({
  declarations: [
    CategoryComponent,
    NewCategoryComponent
  ],
  imports: [
    RouterModule,
    CommonModule,
    ReactiveFormsModule,
    ComponentsInternalModule,
  ],
  providers: [],
})
export class CategoryModule {}
