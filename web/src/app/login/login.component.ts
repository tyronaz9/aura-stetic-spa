import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  usuario = '';
  contrasena = '';
  error = '';

  iniciarSesion(): void {
    if (!this.auth.iniciarSesion(this.usuario.trim(), this.contrasena)) {
      this.error = 'Usuario o contraseña incorrectos.';
      return;
    }

    this.error = '';
    void this.router.navigateByUrl('/dashboard');
  }
}
