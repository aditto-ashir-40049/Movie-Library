import { NgIf } from '@angular/common';
import { Component, Input, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { User } from '../models/User';
import { UserService } from '../user.service';

@Component({
  selector: 'app-movie-list-item',
  imports: [RouterLink, NgIf],
  templateUrl: './movie-list-item.component.html',
  styleUrl: './movie-list-item.component.css',
})
export class MovieListItemComponent implements OnInit {
  isLoggedIn = JSON.parse(localStorage.getItem('isLoggedIn') || 'false');
  isInWatchlist: boolean = false;

  userData: User = localStorage.getItem('user')
    ? JSON.parse(localStorage.getItem('user') || '{}')
    : null;

  constructor(private authService: UserService) {}

  @Input() id!: number;
  @Input() title!: string;
  @Input() year!: string;
  @Input() posterUrl!: string;
  @Input() loadData!: () => void;

  ngOnInit() {
    this.isInWatchlist = this.userData?.watchList?.includes(this.id) || false;
  }

  addToWatchlist(id: number) {
    const user: User = localStorage.getItem('user')
      ? JSON.parse(localStorage.getItem('user') || '{}')
      : null;
    console.log([user.watchList, id]);

    const updatedWatchList = user.watchList?.includes(id)
      ? user.watchList
      : [...(user.watchList || []), id];

    const updatedUser = {
      ...user,
      watchList: updatedWatchList, // WRONG if watchList undefined
    };
    this.authService.updateUser(updatedUser).subscribe({
      next: (response) => {
        console.log(response);
        if (response) {
          localStorage.setItem('user', JSON.stringify(response));
          this.loadData();
        }
      },
      error: (err) => {
        console.error('Error fetching data:', err);
      },
    });
  }

  removeFromWatchlist(id: number) {
    const user: User = localStorage.getItem('user')
      ? JSON.parse(localStorage.getItem('user') || '{}')
      : null;
    console.log([user.watchList, id]);

    const updatedWatchList =
      user.watchList?.filter((item) => item !== id) || [];

    const updatedUser = {
      ...user,
      watchList: updatedWatchList, // WRONG if watchList undefined
    };
    this.authService.updateUser(updatedUser).subscribe({
      next: (response) => {
        console.log(response);
        if (response) {
          localStorage.setItem('user', JSON.stringify(response));
          this.loadData();
        }
      },
      error: (err) => {
        console.error('Error fetching data:', err);
      },
    });
  }

  addToHistoryList(id: number) {
    const user: User = localStorage.getItem('user')
      ? JSON.parse(localStorage.getItem('user') || '{}')
      : null;
    console.log([user.historyList, id]);

    const updatedHistoryList = user.historyList?.includes(id)
      ? user.historyList
      : [...(user.historyList || []), id];

    const updatedUser = {
      ...user,
      historyList: updatedHistoryList, // WRONG if watchList undefined
    };
    this.authService.updateUser(updatedUser).subscribe({
      next: (response) => {
        console.log(response);
        if (response) {
          localStorage.setItem('user', JSON.stringify(response));
          this.loadData();
        }
      },
      error: (err) => {
        console.error('Error fetching data:', err);
      },
    });
  }
}
