import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-image-carousel',
  templateUrl: './image-carousel.component.html',
  styleUrls: ['./image-carousel.component.scss'],
})
export class ImageCarouselComponent implements OnInit {

  @Input() images: any[] = [];
  imageNumber: number = 0;

  constructor() {}

  ngOnInit(): void {}

  nextPrevious(next: boolean) {
    let number = this.imageNumber;
    if (next) {
      number++;
      if (number >= this.images.length){
        number = 0;
      }
    } else {
      number--;
      if (number < 0){
        number = this.images.length - 1;
      }
    }
    this.imageNumber = number;
  }

  resetImageNumber(){
    this.imageNumber = 0;
  }
}
