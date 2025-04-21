import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { User } from './models/User';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private apiUrl = 'http://localhost:3000';

  constructor(private http: HttpClient) {}

  login(email: string, password: string): Observable<any> {
    return this.http
      .get<any[]>(`${this.apiUrl}/users?email=${email}&password=${password}`)
      .pipe(map((users) => (users.length > 0 ? users[0] : null)));
  }

  getUsers(): Observable<any> {
    return this.http.get<any[]>(`${this.apiUrl}/users`);
  }

  // Update user

  postUser(user: User): Observable<User> {
    return this.http.post<User>(`${this.apiUrl}/users`, user).pipe(
      catchError((error) => {
        return throwError(() => error);
      })
    );
  }

  updateUser(user: User): Observable<User> {
    console.log(`Attempting to update user at: ${this.apiUrl}/${user?.id}`);
    console.log('Payload:', user);

    return this.http.put<User>(`${this.apiUrl}/users/${user?.id}`, user).pipe(
      catchError((error) => {
        console.error('Update error:', error);
        return throwError(() => error);
      })
    );
  }

  removeUser(id: Number): Observable<User> {
    return this.http.delete<User>(`${this.apiUrl}/users/${id}`).pipe(
      catchError((error) => {
        console.error('delete error:', error);
        return throwError(() => error);
      })
    );
  }
}
