import { Routes } from '@angular/router';
import { AddMovieComponent } from './add-movie/add-movie.component';
import { AdminMovieListComponent } from './admin-movie-list/admin-movie-list.component';
import { adminGuard } from './admin.guard';
import { authGuard } from './auth.guard';
import { bothGuard } from './both.guard';
import { HomeComponent } from './components/home/home.component';
import { LoginComponent } from './components/login/login.component';
import { FriendListComponent } from './friend-list/friend-list.component';
import { GuestComponent } from './guest/guest.component';
import { HistoryListComponent } from './history-list/history-list.component';
import { MovieItemDetailComponent } from './movie-item-detail/movie-item-detail.component';
import { MovieListComponent } from './movie-list/movie-list.component';
import { ProfileComponent } from './profile/profile.component';
import { RegisterComponent } from './register/register.component';
import { UserListComponent } from './user-list/user-list.component';
import { WatchListComponent } from './watch-list/watch-list.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'guest', component: GuestComponent },
  { path: 'profile', component: ProfileComponent, canActivate: [authGuard] },
  { path: 'movies', component: MovieListComponent, canActivate: [authGuard] },
  {
    path: 'admin-movies',
    component: AdminMovieListComponent,
    canActivate: [adminGuard],
  },
  {
    path: 'add-movie/:id',
    component: AddMovieComponent,
    canActivate: [adminGuard],
  },
  { path: 'users', component: UserListComponent, canActivate: [bothGuard] },
  { path: 'friends', component: FriendListComponent, canActivate: [authGuard] },
  {
    path: 'watch-list',
    component: WatchListComponent,
    canActivate: [authGuard],
  },
  {
    path: 'history-list',
    component: HistoryListComponent,
    canActivate: [authGuard],
  },
  {
    path: 'movies/:id',
    component: MovieItemDetailComponent,
    canActivate: [authGuard],
  },
];
