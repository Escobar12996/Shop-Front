import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { CategoryComponent } from './category.component';
import { CategoryFormComponent } from './categoryForm/categoryForm.component';
import { ComponentsInternalModule } from '../../components/components-Internal.module';

@NgModule({
    declarations: [
        CategoryComponent,
        CategoryFormComponent,
    ],
    providers: [],
    imports: [
        ReactiveFormsModule,
        RouterModule,
        FormsModule,
        ComponentsInternalModule,
        CommonModule
    ]
})
export class CategoryModule {}
