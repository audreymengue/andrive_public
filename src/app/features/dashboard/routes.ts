import { Routes } from '@angular/router';

export const DASHBOARD_ROUTES: Routes = [
  { path: '', pathMatch: 'full', loadComponent: () => import('./views/dashboard.page').then((module) => module.DashboardPage), title: 'Tableau de bord' },
];
