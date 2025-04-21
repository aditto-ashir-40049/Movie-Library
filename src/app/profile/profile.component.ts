import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Router } from '@angular/router';
import { UserService } from '../user.service';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  imports: [CommonModule, ReactiveFormsModule],
})
export class ProfileComponent implements OnInit {
  profileForm!: FormGroup;
  isLoading = false;

  user = localStorage.getItem('user')
    ? JSON.parse(localStorage.getItem('user') || '{}')
    : null;

  constructor(
    private fb: FormBuilder,
    private authService: UserService,
    private router: Router
  ) {}

  goBack() {
    window.history.back();
  }

  ngOnInit(): void {
    const user = localStorage.getItem('user')
      ? JSON.parse(localStorage.getItem('user') || '{}')
      : null;

    console.log(user);
    this.profileForm = this.fb.group({
      fullName: [
        user?.fullName || '',
        [Validators.required, Validators.minLength(2)],
      ],
      email: [user?.email || '', [Validators.required, Validators.email]],
      password: [
        user?.password || '',
        [Validators.required, Validators.minLength(6)],
      ],
      age: [user?.age || ''],
      gender: [user?.gender || ''],
      phoneNumber: [user?.phoneNumber || ''],
      address: [user?.address || ''],
      city: [user?.city || ''],
      country: [user?.country || ''],
      dateOfBirth: [user?.dateOfBirth || ''],
    });

    console.log(this.profileForm.value);
  }

  onSubmit(): void {
    if (this.profileForm.valid) {
      const user = localStorage.getItem('user')
        ? JSON.parse(localStorage.getItem('user') || '{}')
        : null;

      console.log(this.profileForm.value);
      this.isLoading = true;

      this.authService
        .updateUser({ ...user, ...this.profileForm.value })
        .subscribe({
          next: (response) => {
            console.log(response);
            if (response) {
              localStorage.setItem('user', JSON.stringify(response));
              this.isLoading = false;
              this.router.navigate(['/movies']);
            }
          },
          error: (err) => {
            console.error('Error fetching data:', err);
          },
        });
    }
  }
}
