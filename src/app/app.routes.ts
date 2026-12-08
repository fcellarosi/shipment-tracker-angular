import { Routes } from '@angular/router';
import { authGuard } from './auth.guard';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'shipments' },
  {
    path: 'shipments',
    title: 'Shipments',
    loadComponent: () => import('./shipment-list/shipment-list').then((m) => m.ShipmentList),
  },
  {
    path: 'shipments/new',
    title: 'New shipment',
    canActivate: [authGuard],
    loadComponent: () => import('./shipment-form/shipment-form').then((m) => m.ShipmentForm),
  },
  {
    path: 'login',
    title: 'Sign in',
    loadComponent: () => import('./login/login').then((m) => m.Login),
  },
  { path: '**', redirectTo: 'shipments' },
];