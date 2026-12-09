import { TestBed } from '@angular/core/testing';
import { AuthService } from './auth.service';

describe('AuthService', () => {
  let auth: AuthService;

  beforeEach(() => {
    sessionStorage.clear();
    TestBed.configureTestingModule({});
    auth = TestBed.inject(AuthService);
  });

  it('accepts the admin credentials and clears the session on logout', () => {
    expect(auth.iniciarSesion('admin', 'aura2026')).toBe(true);
    expect(auth.sesionActiva()).toBe(true);

    auth.cerrarSesion();

    expect(auth.sesionActiva()).toBe(false);
  });

  it('rejects invalid credentials without creating a session', () => {
    expect(auth.iniciarSesion('admin', 'incorrecta')).toBe(false);
    expect(auth.sesionActiva()).toBe(false);
  });
});
