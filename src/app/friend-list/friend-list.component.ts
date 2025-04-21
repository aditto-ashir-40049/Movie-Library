import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { User } from '../models/User';
import { UserService } from '../user.service';

@Component({
  selector: 'app-friend-list',
  imports: [CommonModule],
  templateUrl: './friend-list.component.html',
  styleUrl: './friend-list.component.css',
})
export class FriendListComponent {
  users: User[] = [];

  constructor(private authService: UserService) {}

  ngOnInit() {
    this.loadData();
  }
  goBack() {
    window.history.back();
  }
  loadData() {
    this.authService.getUsers().subscribe({
      next: (response) => {
        console.log(response);
        this.users = response.filter((movie: User) => {
          const user: User = localStorage.getItem('user')
            ? JSON.parse(localStorage.getItem('user') || '{}')
            : null;

          const friends = user.friends || [];
          return friends.includes(movie.id);
        });

        console.log(this.users);
      },
      error: (err) => {
        console.error('Error fetching data:', err);
      },
    });
  }

  shareWatchList(userData: User) {
    const user: User = localStorage.getItem('user')
      ? JSON.parse(localStorage.getItem('user') || '{}')
      : null;

    const updatedUser = {
      ...userData,
      watchList: [...(userData?.watchList || []), ...(user.watchList || [])],
    };

    this.authService.updateUser(updatedUser).subscribe({
      next: (response) => {
        console.log(response);
      },
      error: (err) => {
        console.error('Error fetching data:', err);
      },
    });
  }

  removeFriend(id: number) {
    const user: User = localStorage.getItem('user')
      ? JSON.parse(localStorage.getItem('user') || '{}')
      : null;
    console.log([user.friends, id]);

    const updatedFriends = user.friends?.includes(id)
      ? user.friends.filter((friendId) => friendId !== id)
      : [...(user.friends || []), id];

    const updatedUser = {
      ...user,
      friends: updatedFriends, // WRONG if watchList undefined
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
