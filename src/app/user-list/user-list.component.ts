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
  showSuccessMessage = false;
  successMessage = '';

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
        console.log(this.users);
      },
      error: (err) => {
        console.error('Error fetching data:', err);
      },
    });
  }

  addFriend(id: number) {
    const user: User = JSON.parse(localStorage.getItem('user') || '{}');
    
    // Initialize friends array if it doesn't exist
    const currentFriends = user.friends || [];
    
    // Check if already friends
    if (currentFriends.includes(id)) {
      this.showSuccessMessage = true;
      this.successMessage = 'Already friends!';
      setTimeout(() => this.showSuccessMessage = false, 3000);
      return;
    }

    const updatedUser = {
      ...user,
      friends: [...currentFriends, id]
    };

    this.authService.updateUser(updatedUser).subscribe({
      next: (response) => {
        console.log(response);
        if (response) {
          localStorage.setItem('user', JSON.stringify(response));
          this.showSuccessMessage = true;
          this.successMessage = 'Friend added successfully!';
          setTimeout(() => this.showSuccessMessage = false, 3000);
          
          // Update the local userInfo
          this.userInfo = response;
        }
      },
      error: (err) => {
        console.error('Error updating user:', err);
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