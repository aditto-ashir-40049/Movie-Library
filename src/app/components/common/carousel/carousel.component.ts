import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  CarouselComponent,
  CarouselControlComponent,
  CarouselInnerComponent,
  CarouselItemComponent,
} from '@coreui/angular';

@Component({
  selector: 'app-carousel1',
  templateUrl: './carousel.component.html',
  standalone: true,
  imports: [
    CarouselComponent,
    CarouselInnerComponent,
    CarouselItemComponent,
    CarouselControlComponent,
    RouterLink,
  ],
})
export class CarouselComponent1 {
  images = [
    '../../../../assets/C1.jpg',
    '../../../../assets/C2.jpg',
    '../../../../assets/C3.jpg',
    '../../../../assets/C4.jpg',
    '../../../../assets/C5.jpg',
    '../../../../assets/C6.jpg',
    '../../../../assets/C7.jpg',
    '../../../../assets/C8.jpg',
    '../../../../assets/C9.jpg',
    '../../../../assets/C11.jpg',
    '../../../../assets/C12.jpg',
    '../../../../assets/C13.jpg',
    '../../../../assets/C14.jpg',
  ];

  slides: any[] = new Array(3).fill({
    id: -1,
    src: '',
    title: '',
    subtitle: '',
  });

  ngOnInit(): void {
    this.slides[0] = {
      src: '../../../../assets/C1.jpg',
    };
    this.slides[1] = {
      src: '../../../../assets/C2.jpg',
    };
    this.slides[2] = {
      src: '../../../../assets/C3.jpg',
    };
  }
}
