import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Product } from 'api/models';
import { AllEvents } from '../models/models';
import { AllServices } from 'src/app/services/allServices.service';

export interface EventLoadJson {
  type: 'cerrar' | 'json';
  data: string;
}

@Component({
  selector: 'app-listItemProduct',
  templateUrl: './listItemProduct.component.html',
  styleUrls: ['./listItemProduct.component.scss'],
  providers: [ListItemProductComponent],
})
export class ListItemProductComponent {

  @Input() product!: Product;
  @Output() editEventEmitter: EventEmitter<AllEvents> = new EventEmitter();
  constructor(
    public allServices: AllServices
  ) {}

  public events(event: AllEvents){
    if (!this?.product){
      return;
    }

    this.editEventEmitter.emit({action: 'CLICK',product: this.product});
  }
}
