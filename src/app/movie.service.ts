// data.service.ts
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, Observable, throwError } from 'rxjs';
import { Movie } from './models/Movie';

@Injectable({
  providedIn: 'root',
})
export class MovieService {
  private apiUrl = 'http://localhost:3000';

  constructor(private http: HttpClient) {}

  addMovie(movie: Movie): Observable<Movie> {
    return this.http.post<Movie>(`${this.apiUrl}/movieAllInfo`, movie).pipe(
      catchError((error) => {
        return throwError(() => error);
      })
    );
  }
  updateMovie(movie: Movie): Observable<Movie> {
    return this.http
      .put<Movie>(`${this.apiUrl}/movieAllInfo/${movie?.id}`, movie)
      .pipe(
        catchError((error) => {
          return throwError(() => error);
        })
      );
  }
  deleteMovie(id: number): Observable<Movie> {
    return this.http.delete<Movie>(`${this.apiUrl}/movieAllInfo/${id}`).pipe(
      catchError((error) => {
        return throwError(() => error);
      })
    );
  }
  getMovies(): Observable<any> {
    return this.http.get(`${this.apiUrl}/movieAllInfo`);
  }
  getMovieById(id: number | null): Observable<any> {
    return this.http.get(`${this.apiUrl}/movieAllInfo/${id}`);
  }
}
