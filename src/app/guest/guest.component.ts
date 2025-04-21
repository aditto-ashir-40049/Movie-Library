import { Component } from '@angular/core';
import { Movie } from '../models/Movie';
import { MovieListItemComponent } from '../movie-list-item/movie-list-item.component';
import { MovieService } from '../movie.service';

@Component({
  selector: 'app-guest',
  imports: [MovieListItemComponent],
  templateUrl: './guest.component.html',
  styleUrl: './guest.component.css',
})
export class GuestComponent {
  movies: Movie[] = [];

  constructor(private movieService: MovieService) {}

  ngOnInit() {
    this.loadData();
  }

  goBack() {
    window.history.back();
  }

  loadData() {
    this.movieService.getMovies().subscribe({
      next: (response) => {
        console.log(response);
        this.movies = response;
      },
      error: (err) => {
        console.error('Error fetching data:', err);
      },
    });
  }
}
