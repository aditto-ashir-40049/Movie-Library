import { Component } from '@angular/core';
import { Movie } from '../models/Movie';
import { User } from '../models/User';
import { MovieListItemComponent } from '../movie-list-item/movie-list-item.component';
import { MovieService } from '../movie.service';

@Component({
  selector: 'app-history-list',
  imports: [MovieListItemComponent],
  templateUrl: './history-list.component.html',
  styleUrl: './history-list.component.css',
})
export class HistoryListComponent {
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

          const historyList = user.historyList || [];
          return historyList.includes(movie.id);
        });
      },
      error: (err) => {
        console.error('Error fetching data:', err);
      },
    });
  }
}
