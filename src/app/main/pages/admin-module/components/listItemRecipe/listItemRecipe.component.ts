import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Recipe } from 'api/models';
import { RecipeInternalService } from 'api/services';
import { AllEvents } from '../../models/models';
import { AllServices } from '../../services/allServices.service';

export interface EventLoadJson {
  type: 'cerrar' | 'json';
  data: string;
}

@Component({
  selector: 'app-listItemRecipe',
  templateUrl: './listItemRecipe.component.html',
  styleUrls: ['./listItemRecipe.component.scss'],
  providers: [ListItemRecipeComponent],
})
export class ListItemRecipeComponent {

  @Input() recipe!: Recipe;
  @Output() editEventEmitter: EventEmitter<AllEvents> = new EventEmitter();
  constructor(
    private recipeInternalService: RecipeInternalService,
    public allServices: AllServices
  ) {}

  toggleChange(booleanChange: "view" | "highlight" | "newRecipe") {
    if (!this?.recipe?.id){
      return;
    }
    this.allServices.loadPageAdd();
    this.recipeInternalService.recipeChangeBool({
      id: this?.recipe?.id,
      boolean: booleanChange,
    }).subscribe(response => {
      if (response !== undefined){
        this.recipe = response as Recipe;
      }
      this.allServices.loadPageDisable();
    },error => {
      console.log(error)
      this.allServices.loadPageDisable();
    })
  }

  public editEventEmitterFunction(){
    if (!this?.recipe){
      return;
    }

    this.editEventEmitter.emit({action: 'CLICK',recipe: this.recipe});
  }
}
