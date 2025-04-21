import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatDividerModule } from '@angular/material/divider';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import {} from '@angular/material/snack-bar';
import { Router } from '@angular/router';
// import { Store } from '@ngrx/store';
import { MatMenuModule } from '@angular/material/menu';
import { UserService } from '../../user.service';

// import { AuthService } from '../services/auth.service';
// import { loginSuccess } from '../store/auth.actions';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatDividerModule,
    MatButtonModule,
    MatIconModule,
    MatMenuModule,
  ],
  templateUrl: './login.component.html',
})
export class LoginComponent {
  loginForm: FormGroup;
  showPassword = false;
  isLoading = false;
  loginError = '';

  constructor(
    private fb: FormBuilder,
    private authService: UserService,
    private router: Router // private store: Store, // private snackBar: MatSnackBar
  ) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
    });
  }

  togglePasswordVisibility(): void {
    this.showPassword = !this.showPassword;
  }

  isSubmitting = false;

  onSubmit(): void {
    if (this.loginForm.invalid) {
      return;
    }

    this.isLoading = true;
    this.loginError = '';

    const { email, password } = this.loginForm.value;

    this.authService.login(email, password).subscribe({
      next: (response) => {
        console.log(response);
        if (response) {
          localStorage.setItem('user', JSON.stringify(response));
          localStorage.setItem('isLoggedIn', JSON.stringify(true));
          response.role === 'admin'
            ? this.router.navigate(['/admin-movies'])
            : this.router.navigate(['/movies']);
          this.isLoading = false;
        }
      },
      error: (err) => {
        console.error('Error fetching data:', err);
      },
    });

    // this.authService.login(email, password).subscribe({
    //   next: (user) => {
    //     if (user && user.length > 0) {
    //       this.store.dispatch(loginSuccess({ user: user[0] }));

    //       if (user[0].role === 'user') {
    //         this.router.navigate(['/user']);
    //       } else if (user[0].role === 'admin') {
    //         this.router.navigate(['/admin']);
    //       } else {
    //         this.router.navigate(['/']);
    //       }
    //     } else {
    //       this.loginError = 'Invalid credentials. Please try again.';
    //       this.snackBar.open(this.loginError, 'Close', { duration: 5000 });
    //     }
    //     this.isLoading = false;
    //   },
    //   error: (err) => {
    //     console.error('Login failed:', err);
    //     this.loginError =
    //       'Login failed. Please check your credentials and try again.';
    //     this.snackBar.open(this.loginError, 'Close', { duration: 5000 });
    //     this.isLoading = false;
    //   },
    // });
  }

  navigateToRegister(): void {
    this.router.navigate(['/register']);
  }
}
