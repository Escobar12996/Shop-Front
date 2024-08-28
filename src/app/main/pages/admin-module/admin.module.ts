import { NgModule, LOCALE_ID } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AdminComponent } from './admin.component';
import { AdminRoutingModule } from './admin-routing.module';
import { LoginComponent } from './pages/login/login.component';
import { ReactiveFormsModule } from '@angular/forms';
import { ComponentsInternalModule } from './components/components-Internal.module';
import { ComponentsExternalModule } from '../external-module/components/components-external.module';
import { CategoryModule } from './pages/category/category.module';
import { ProductModule } from './pages/product/product.module';

@NgModule({
    declarations: [
        AdminComponent,
        LoginComponent,
    ],
    providers: [],
    imports: [
        RouterModule,
        CommonModule,
        AdminRoutingModule,
        ReactiveFormsModule,
        ComponentsInternalModule,
        CategoryModule,
        ProductModule,
        ComponentsExternalModule
    ]
})
export class AdminPageModule {}
