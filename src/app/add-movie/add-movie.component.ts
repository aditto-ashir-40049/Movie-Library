import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Movie } from '../models/Movie';
import { MovieService } from '../movie.service';

@Component({
  selector: 'app-add-movie',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './add-movie.component.html',
  styleUrl: './add-movie.component.css',
})
export class AddMovieComponent implements OnInit {
  movieData: Movie = {} as Movie; // Initialize with empty object
  movieForm!: FormGroup;
  isLoading = false;
  id: number | string | null = null;
  buttonText = 'Add Movie';

  constructor(
    private fb: FormBuilder,
    private movieService: MovieService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit() {
    this.id = this.route.snapshot.paramMap.get('id');
    this.initializeForm(); // Initialize form with empty values first
    this.loadData();
    if (this.id && Number(this.id) > 0) {
      this.buttonText = 'Update Movie'; // Change button text for update
    } else {
      this.buttonText = 'Add Movie'; // Default button text for add
    }
  }

  loadData() {
    if (this.id && Number(this.id) > 0) {
      this.movieService.getMovieById(Number(this.id)).subscribe({
        next: (response) => {
          this.movieData = response;
          this.movieForm.patchValue(this.movieData); // Update form with loaded data
        },
        error: (err) => {
          console.error('Error fetching data:', err);
        },
      });
    }
  }
  goBack() {
    window.history.back();
  }

  initializeForm() {
    this.movieForm = this.fb.group({
      Title: [this.movieData?.Title || '', [Validators.required]],
      id: [this.movieData?.id],
      Year: [this.movieData?.Year, [Validators.required]],
      Rated: [this.movieData?.Rated],
      Released: [this.movieData?.Released],
      Runtime: [this.movieData?.Runtime],
      Genre: [this.movieData?.Genre, [Validators.required]],
      Director: [this.movieData?.Director, [Validators.required]],
      Writer: [this.movieData?.Writer, [Validators.required]],
      Actors: [this.movieData?.Actors],
      Plot: [this.movieData?.Plot],
      Language: [this.movieData?.Language],
      Country: [this.movieData?.Country],
      Awards: [this.movieData?.Awards],
      Poster: [this.movieData?.Poster, [Validators.required]],
      Metascore: [this.movieData?.Metascore],
      imdbRating: [this.movieData?.imdbRating],
      imdbVotes: [this.movieData?.imdbVotes],
      imdbID: [this.movieData?.imdbID],
      Type: [this.movieData?.Type],
      DVD: [this.movieData?.DVD],
      BoxOffice: [this.movieData?.BoxOffice],
      Production: [this.movieData?.Production],
      Website: [this.movieData?.Website],
      Response: [this.movieData?.Response],
    });
  }

  onSubmit() {
    if (this.movieForm.valid) {
      this.isLoading = true;
      if (this.id && Number(this.id) > 0) {
        this.movieService.updateMovie(this.movieForm.value).subscribe({
          next: (response) => {
            console.log(response);
            if (response) {
              this.isLoading = false;
              this.router.navigate(['/admin-movies']);
            }
          },
          error: (err) => {
            console.error('Error:', err);
            this.isLoading = false;
          },
        });
      } else {
        this.movieService.addMovie(this.movieForm.value).subscribe({
          next: (response) => {
            console.log(response);
            if (response) {
              this.isLoading = false;
              this.router.navigate(['/admin-movies']);
            }
          },
          error: (err) => {
            console.error('Error:', err);
            this.isLoading = false;
          },
        });
      }
    }
  }
}
