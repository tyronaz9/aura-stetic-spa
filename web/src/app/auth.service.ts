import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly claveSesion = 'aura-admin-authenticated';

  iniciarSesion(usuario: string, contraseña: string): boolean {
    if (usuario !== 'admin' || contraseña !== 'aura2026') return false;
    sessionStorage.setItem(this.claveSesion, 'true');
    return true;
  }

  sesionActiva(): boolean {
    return sessionStorage.getItem(this.claveSesion) === 'true';
  }

  cerrarSesion(): void {
    sessionStorage.removeItem(this.claveSesion);
  }
}
