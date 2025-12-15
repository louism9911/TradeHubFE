import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './register.html',
  styleUrl: './register.less',
})
export class Register {
  errorMessage = '';
  successMessage = '';
  loading = false;
  private formBuilder = inject(FormBuilder);

  registerForm = this.formBuilder.group({
    username: ['', [Validators.required, Validators.minLength(3)]],
    password: ['', [Validators.required, Validators.minLength(6)]],
  });

  constructor(private authService: AuthService, private router: Router) {}

  onSubmit() {
    if (this.registerForm.invalid || this.loading) {
      return;
    }

    this.loading = true;
    const { username, password } = this.registerForm.value;

    this.authService.register(username!, password!).subscribe({
      next: () => {
        this.successMessage = 'Account created! You can login now.';
        this.loading = false;
        setTimeout(() => this.router.navigate(['/login']), 1200);
      },
      error: () => {
        this.errorMessage = 'Unable to register right now.';
        this.loading = false;
      },
    });
  }
}
