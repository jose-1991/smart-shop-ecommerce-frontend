import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html'
})
export class RegisterComponent {
  form: FormGroup;
  loading = false;
  showPassword = false;

  constructor(
    private fb: FormBuilder,
    private auth: AuthService,
    private router: Router,
    private snack: MatSnackBar
  ) {
    this.form = this.fb.group({
      name:     ['', [Validators.required, Validators.minLength(2)]],
      email:    ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  submit(): void {
    if (this.form.invalid) return;
    this.loading = true;
    this.auth.register(this.form.value).subscribe({
      next: () => {
        this.snack.open('¡Cuenta creada exitosamente!', '✓', { duration: 3000, panelClass: 'success-snackbar' });
        this.router.navigate(['/']);
      },
      error: (e) => {
        this.loading = false;
        this.snack.open(e.error?.message || 'Error al registrarse', 'X', { duration: 4000, panelClass: 'error-snackbar' });
      }
    });
  }

  googleRegister(): void {
    this.snack.open('Configura tu GOOGLE_CLIENT_ID en environment.ts para activar Google Sign-In', 'OK', { duration: 5000 });
  }
}
