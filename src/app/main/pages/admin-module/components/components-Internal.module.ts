import { NgModule, CUSTOM_ELEMENTS_SCHEMA  } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule, ReactiveFormsModule} from '@angular/forms';
import { HeaderInternalComponent } from './header-internal/header-Internal.component';
import { ListItemCategoryComponent } from './listItemCategory/listItemCategory.component';
import { ModalComponent } from './modal/modal.component';


const COMPONENTS = [
HeaderInternalComponent,
ListItemCategoryComponent,
ModalComponent
]

@NgModule({
	declarations: [...COMPONENTS,],
	imports: [
		CommonModule,
		RouterModule,
		FormsModule,
		ReactiveFormsModule,
	],
	entryComponents: [...COMPONENTS],
	exports: [...COMPONENTS],
	schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class ComponentsInternalModule {}
