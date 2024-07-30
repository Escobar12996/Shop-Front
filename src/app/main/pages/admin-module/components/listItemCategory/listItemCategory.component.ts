import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Category } from 'api/models';
import { AllEvents } from '../models/allEvents';
import { CategoryService } from 'api/services';
import { AllServices } from 'src/app/services/allServices.service';

export interface EventLoadJson {
  type: 'cerrar' | 'json';
  data: string;
}

@Component({
  selector: 'app-listItemCategory',
  templateUrl: './listItemCategory.component.html',
  styleUrls: ['./listItemCategory.component.scss'],
  providers: [ListItemCategoryComponent],
})
export class ListItemCategoryComponent {

  @Input() category!: Category;
  @Output() editEventEmitter: EventEmitter<AllEvents> = new EventEmitter();
  constructor(
    public allServices: AllServices
  ) {}

  public events(event: AllEvents){
    if (!this?.category){
      return;
    }

    this.editEventEmitter.emit({action: 'CLICK',category: this.category});
  }
}
