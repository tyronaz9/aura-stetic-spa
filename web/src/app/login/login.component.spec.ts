import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { LoginComponent } from './login.component';

@Component({ standalone: true, template: '' })
class DashboardRouteStub {}

describe('LoginComponent', () => {
  it('redirects to the dashboard after a successful login', async () => {
    TestBed.configureTestingModule({
      imports: [LoginComponent],
      providers: [
        provideRouter([{ path: 'dashboard', component: DashboardRouteStub }]),
      ],
    });

    const fixture = TestBed.createComponent(LoginComponent);
    const component = fixture.componentInstance;
    component.usuario = 'admin';
    component.contrasena = 'aura2026';
    component.iniciarSesion();
    await fixture.whenStable();

    expect(TestBed.inject(Router).url).toBe('/dashboard');
  });

  it('shows an error and stays put when credentials are invalid', () => {
    TestBed.configureTestingModule({
      imports: [LoginComponent],
      providers: [
        provideRouter([{ path: 'dashboard', component: DashboardRouteStub }]),
      ],
    });

    const component = TestBed.createComponent(LoginComponent).componentInstance;
    component.usuario = 'admin';
    component.contrasena = 'incorrecta';
    component.iniciarSesion();

    expect(component.error).toBe('Usuario o contraseña incorrectos.');
    expect(TestBed.inject(Router).url).toBe('/');
  });
});
