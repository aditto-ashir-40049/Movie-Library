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
  // movie = {
  //   title: 'Last Action Hero',
  //   rating: '6.5',
  //   year: '1993',
  //   genre: 'Action, Adventure, Comedy',
  //   runtime: '130 min',
  //   released: '18 Jun 1993',
  //   boxOffice: '$50,016,394',
  //   awards: '1 win & 16 nominations total',
  //   production: 'N/A',
  //   poster:
  //     'https://m.media-amazon.com/images/M/MV5BZGU2NWQyY2ItY2JiZS00ZDJhLWI0NDQtNjMyNWU3MDA1NTgzXkEyXkFqcGc@._V1_SX300.jpg',
  //   plot: 'With the help of a magic ticket, a young movie fan is transported into the fictional world of his favorite action movie character.',
  //   director: 'John McTiernan',
  //   writer: 'Zak Penn, Adam Leff, Shane Black',
  //   actors: 'Arnold Schwarzenegger, F. Murray Abraham, Art Carney',
  //   ratings: {
  //     imdb: '6.5/10',
  //     rotten: '42%',
  //     meta: '44/100',
  //   },
  // };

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
