import { Component } from '@angular/core';
import { Movie } from '../models/Movie';
import { User } from '../models/User';
import { MovieListItemComponent } from '../movie-list-item/movie-list-item.component';
import { MovieService } from '../movie.service';

@Component({
  selector: 'app-watch-list',
  imports: [MovieListItemComponent],
  templateUrl: './watch-list.component.html',
  styleUrl: './watch-list.component.css',
})
export class WatchListComponent {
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
        this.movies = response.filter((movie: Movie) => {
          const user: User = localStorage.getItem('user')
            ? JSON.parse(localStorage.getItem('user') || '{}')
            : null;

          const watchList = user.watchList || [];
          return watchList.includes(movie.id); // Filter movies based on user's watchlist
        });
      },
      error: (err) => {
        console.error('Error fetching data:', err);
      },
    });
  }
}
