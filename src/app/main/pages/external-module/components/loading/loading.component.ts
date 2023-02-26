import { Component, OnInit } from '@angular/core';
import { AllServices } from 'src/app/services/allServices.service';

@Component({
  selector: 'app-loading',
  templateUrl: './loading.component.html',
  styleUrls: ['./loading.component.scss'],
  providers: [LoadingComponent],
})
export class LoadingComponent implements OnInit {
  loading = false;

  constructor(private allServices: AllServices) {}

  ngOnInit(): void {
    this.allServices.loadingNumber.subscribe((value) => {
      if (value > 0) {
        this.loading = true;
      } else {
        this.loading = false;
      }
    });
  }
}
