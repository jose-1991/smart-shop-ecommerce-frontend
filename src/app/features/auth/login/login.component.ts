import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html'
})
export class LoginComponent {
  form: FormGroup;
  loading = false;
  showPassword = false;
  errorMsg = '';

  constructor(
    private fb: FormBuilder,
    private auth: AuthService,
    private router: Router,
    private snack: MatSnackBar
  ) {
    this.form = this.fb.group({
      email:    ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  submit(): void {
    if (this.form.invalid) return;
    this.loading = true;
    this.errorMsg = '';

    this.auth.login(this.form.value).subscribe({
      next: () => {
        this.snack.open('¡Bienvenido!', '✓', { duration: 2000, panelClass: 'success-snackbar' });
        this.router.navigate(['/']);
      },
      error: (e) => {
        this.loading = false;
        // e.status === 0 → backend no disponible (connection refused)
        // e.status === 401 → credenciales incorrectas
        // e.status === 400 → validación
        if (e.status === 0) {
          this.errorMsg = '⚠️ No se puede conectar al servidor. Asegúrate de que el backend esté corriendo en el puerto 8080.';
        } else if (e.status === 401) {
          this.errorMsg = e.error?.message || 'Correo o contraseña incorrectos.';
        } else if (e.status === 400) {
          this.errorMsg = e.error?.message || 'Datos inválidos.';
        } else {
          this.errorMsg = e.error?.message || 'Error al iniciar sesión. Inténtalo de nuevo.';
        }
      }
    });
  }

  fillDemo(email: string, pass: string): void {
    this.form.patchValue({ email, password: pass });
  }

  googleLogin(): void {
    this.snack.open('Configura GOOGLE_CLIENT_ID en environment.ts para activar Google Sign-In', 'OK', { duration: 5000 });
  }
}
