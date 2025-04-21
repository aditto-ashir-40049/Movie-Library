import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CarouselComponent1 } from '../common/carousel/carousel.component';

@Component({
  selector: 'app-home',
  imports: [CarouselComponent1],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent {
  constructor(private router: Router) {}

  handleNavigate() {
    this.router.navigate(['/guest']);
  }

  handleLogInPage() {
    this.router.navigate(['/login']);
  }
}
