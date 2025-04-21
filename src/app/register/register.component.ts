import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Router } from '@angular/router';
import { UserService } from '../user.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css',
})
export class RegisterComponent {
  registerForm: FormGroup;
  isLoading = false;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private authService: UserService
  ) {
    this.registerForm = this.fb.group({
      fullName: ['', [Validators.required]],
      age: ['', [Validators.required]],
      phoneNumber: ['', [Validators.required]],
      gender: ['', [Validators.required]],
      dateOfBirth: ['', [Validators.required]],
      password: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]],
      address: ['', [Validators.required]],
      city: ['', [Validators.required]],
      country: ['', [Validators.required]],
    });
  }

  goBack() {
    window.history.back();
  }

  onSubmit() {
    console.log(this.registerForm.value);
    if (this.registerForm.valid) {
      this.isLoading = true;
      // Simulate API call
      this.authService.postUser(this.registerForm.value).subscribe({
        next: (response) => {
          console.log(response);
          if (response) {
            // localStorage.setItem('user', JSON.stringify(response));
            this.isLoading = false;
            this.router.navigate(['/login']);
          }
        },
        error: (err) => {
          console.error('Error fetching data:', err);
        },
      });
    }
  }
}
