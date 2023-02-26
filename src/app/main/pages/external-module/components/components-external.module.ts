import { NgModule, CUSTOM_ELEMENTS_SCHEMA  } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule, ReactiveFormsModule} from '@angular/forms';
import { HeaderExternalComponent } from './header-external/header-external.component';
import { CardProductComponent } from './card-product/card-product.component';
import { ImageCarouselComponent } from './image-carousel/image-carousel.component';
import { LoadingComponent } from './loading/loading.component';


const COMPONENTS = [
HeaderExternalComponent,
CardProductComponent,
ImageCarouselComponent,
LoadingComponent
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
export class ComponentsExternalModule {}
