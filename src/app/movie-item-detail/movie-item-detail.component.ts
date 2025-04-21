import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Movie } from '../models/Movie';
import { MovieService } from '../movie.service';

@Component({
  selector: 'app-movie-item-detail',
  imports: [CommonModule],
  templateUrl: './movie-item-detail.component.html',
  styleUrl: './movie-item-detail.component.css',
})
export class MovieItemDetailComponent implements OnInit {
  movie!: Movie;
  id!: number | string | null; // Use a union type to allow for null or string
  constructor(
    private movieService: MovieService,
    private route: ActivatedRoute
  ) {}
  

  ngOnInit() {
    this.id = this.route.snapshot.paramMap.get('id');
    this.loadData();

    console.log(this.movie);
  }

  goBack() {
    window.history.back();
  }

  loadData() {
    this.movieService.getMovieById(this.id ? Number(this.id) : null).subscribe({
      next: (response) => {
        console.log(response);
        this.movie = response;

        console.log(this.movie);
      },
      error: (err) => {
        console.error('Error fetching data:', err);
      },
    });
  }
}
