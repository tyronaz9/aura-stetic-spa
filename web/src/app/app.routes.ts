import { Routes } from '@angular/router';
import { InicioComponent } from './index/index.component';
import { authGuard } from './auth.guard';

export const routes: Routes = [
  { path: '', component: InicioComponent },
  {
    path: 'reservar',
    loadComponent: () =>
      import('./reservar/reservar').then((module) => module.ReservarComponent),
  },
  {
    path: 'login',
    loadComponent: () =>
      import('./login/login.component').then((module) => module.LoginComponent),
  },
  {
    path: 'consultar-citas',
    data: { consultaCliente: true },
    loadComponent: () =>
      import('./citas/citas').then((module) => module.CitasComponent),
  },
  {
    path: 'citas',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./citas/citas').then((module) => module.CitasComponent),
  },
  {
    path: 'dashboard',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./dashboard/dashboard').then((module) => module.DashboardComponent),
  },
  { path: '**', redirectTo: '' },
];
