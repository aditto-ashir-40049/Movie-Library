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
        const user: User = JSON.parse(localStorage.getItem('user') || '{}');
        const friends = user.friends || [];
        this.users = response.filter((friend: User) => friends.includes(friend.id));
        console.log(this.users);
      },
      error: (err) => {
        console.error('Error fetching data:', err);
      },
    });
  }

  shareWatchList(userData: User) {
    const user: User = JSON.parse(localStorage.getItem('user') || '{}');
    
    // Check if user has a watchlist to share
    if (!user.watchList || user.watchList.length === 0) {
      this.showSuccessMessage = true;
      this.successMessage = 'Your watchlist is empty!';
      setTimeout(() => this.showSuccessMessage = false, 3000);
      return;
    }

    const updatedUser = {
      ...userData,
      watchList: [...new Set([...(userData?.watchList || []), ...(user.watchList || [])])],
    };

    this.authService.updateUser(updatedUser).subscribe({
      next: (response) => {
        console.log(response);
        this.showSuccessMessage = true;
        this.successMessage = 'Watchlist shared successfully!';
        setTimeout(() => this.showSuccessMessage = false, 3000);
      },
      error: (err) => {
        console.error('Error sharing watchlist:', err);
      },
    });
  }

  removeFriend(id: number) {
    const user: User = JSON.parse(localStorage.getItem('user') || '{}');
    const updatedFriends = (user.friends || []).filter(friendId => friendId !== id);

    const updatedUser = {
      ...user,
      friends: updatedFriends,
    };

    this.authService.updateUser(updatedUser).subscribe({
      next: (response) => {
        console.log(response);
        localStorage.setItem('user', JSON.stringify(response));
        this.loadData();
      },
      error: (err) => {
        console.error('Error removing friend:', err);
      },
    });
  }
}