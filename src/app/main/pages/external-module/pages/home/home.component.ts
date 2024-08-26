import { Component, OnInit } from '@angular/core';
import { Product } from 'api/models';
import { ProductExternalService } from 'api/services';
import { AllServices } from 'src/app/services/allServices.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {

  newProducts: Product[] = [];

  constructor(private allService: AllServices, private productExternalService: ProductExternalService) { }

  ngOnInit(): void {
    this.allService.loadPageAdd();

    this.productExternalService.getNewProducts().subscribe({
      next: (products: Product[]) => {this.newProducts = products;},
      error: (error) => {
        console.error(error);
         this.allService.loadPageDisable();
      },
      complete: () => {
        this.allService.loadPageDisable()
      },
    });
  }

}
