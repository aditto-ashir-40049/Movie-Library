import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { User } from '../models/User';
import { UserService } from '../user.service';

@Component({
  selector: 'app-user-list',
  imports: [CommonModule],
  templateUrl: './user-list.component.html',
  styleUrl: './user-list.component.css',
})
export class UserListComponent {
  users: User[] = [];
  userInfo: User = localStorage.getItem('user')
    ? JSON.parse(localStorage.getItem('user') || '{}')
    : null;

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
        this.users = response.filter((user: User) => user.role == 'user');
        console.log(this.users); // Filter out admin users
      },
      error: (err) => {
        console.error('Error fetching data:', err);
      },
    });
  }

  addFriend(id: number) {
    const user: User = localStorage.getItem('user')
      ? JSON.parse(localStorage.getItem('user') || '{}')
      : null;
    console.log([user.friends, id]);

    const updatedFriends = user.friends?.includes(id)
      ? user.friends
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
        }
      },
      error: (err) => {
        console.error('Error fetching data:', err);
      },
    });
  }

  removeUser(id: number) {
    this.authService.removeUser(id).subscribe({
      next: (response) => {
        console.log(response);
        this.loadData();
      },
      error: (err) => {
        console.error('Delete Error:', err);
      },
    });
  }
}
