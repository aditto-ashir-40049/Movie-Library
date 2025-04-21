import { Component, CUSTOM_ELEMENTS_SCHEMA, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Movie } from '../models/Movie';
import { MovieListItemComponent } from '../movie-list-item/movie-list-item.component';
import { MovieService } from '../movie.service';

@Component({
  selector: 'app-movie-list',
  imports: [MovieListItemComponent, RouterLink],
  templateUrl: './movie-list.component.html',
  styleUrl: './movie-list.component.css',
  standalone: true,
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class MovieListComponent implements OnInit {
  movies: Movie[] = [];
  allMovies: Movie[] = [];

  constructor(private movieService: MovieService, private router: Router) {}

  toggleProfileMenu() {
    const profileMenu = document.getElementById('profile-menu');
    if (profileMenu) {
      profileMenu.classList.toggle('hidden');
    }
  }

  ngOnInit() {
    this.loadData();
  }

  loadData() {
    this.movieService.getMovies().subscribe({
      next: (response) => {
        console.log(response);
        this.movies = response;
        this.allMovies = response;
      },
      error: (err) => {
        console.error('Error fetching data:', err);
      },
    });
  }

  handleInput(event: Event) {
    const searchText = (event.target as HTMLInputElement).value;

    console.log(searchText);

    const filteredMovies = this.allMovies.filter((movie) => {
      if (!searchText) return true; // Show all movies

      if (
        movie.Title.toLocaleLowerCase().includes(searchText.toLocaleLowerCase())
      ) {
        return true; // Show movies with the selected genre
      } else {
        return false;
      }
    });

    this.movies = filteredMovies;
  }

  onSelectChange(event: Event) {
    const selectElement = event.target as HTMLSelectElement;
    const selectedValue = selectElement.value;
    console.log('Selected:', selectedValue);

    const filteredMovies = this.allMovies.filter((movie) => {
      if (selectedValue === 'all') return true; // Show all movies

      if (movie.Genre.includes(selectedValue)) {
        return true; // Show movies with the selected genre
      } else {
        return false;
      }
    });

    this.movies = filteredMovies;

    // Use the selected value
    if (selectedValue === 'all') {
      // Load all movies
    } else if (selectedValue === 'popular') {
      // Load popular movies
    }
    // etc.
  }

  logout() {
    localStorage.removeItem('user');
    localStorage.removeItem('isLoggedIn');
    this.router.navigate(['/']);
  }
}
