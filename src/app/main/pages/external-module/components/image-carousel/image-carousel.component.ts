import { Component, Input, OnInit } from '@angular/core';
import { ImagesProduct } from 'api/models';
import { environment } from 'src/assets/environments/environment';

@Component({
  selector: 'app-image-carousel',
  templateUrl: './image-carousel.component.html',
  styleUrls: ['./image-carousel.component.scss'],
})
export class ImageCarouselComponent implements OnInit {
  @Input() images: ImagesProduct[] | undefined = [];
  public imageNumber: number = 0;
  public enviromentUrl = environment.apiUrl;

  constructor() {}

  ngOnInit(): void {
  }

  nextPrevious(next: boolean) {
    if (!this.images) {
      return;
    }

    let number = this.imageNumber;
    if (next) {
      number++;
      if (number >= this.images.length) {
        number = 0;
      }
    } else {
      number--;
      if (number < 0) {
        number = this.images.length - 1;
      }
    }
    this.imageNumber = number;
  }

  resetImageNumber() {
    this.imageNumber = 0;
  }

  getImage(image: string){
    return this.enviromentUrl + image;
  }
}
