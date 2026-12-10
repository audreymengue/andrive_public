import { Routes } from '@angular/router';
import { AuthGuard } from './core/guards/auth.guard';
import { PasswordChangeGuard } from './core/guards/password-change.guard';
import { RoleGuard } from './core/guards/role.guard';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'login' },
  { path: '', loadChildren: () => import('./features/auth/routes').then((module) => module.AUTH_ROUTES) },
  {
    path: 'premiere-connexion',
    loadComponent: () => import('./features/auth/views/first-connexion/first-connexion.page').then((module) => module.FirstConnexionPage),
    canActivate: [AuthGuard],
    title: 'Première connexion',
  },
  {
    path: 'reset-password',
    loadComponent: () => import('./features/auth/views/reset-password.page').then((module) => module.ResetPasswordPage),
    canActivate: [AuthGuard],
    title: 'Renouveler mon mot de passe',
  },
  {
    path: 'dashboard',
    loadComponent: () => import('./layout/main-layout/main-layout').then((module) => module.MainLayout),
    canActivate: [AuthGuard, PasswordChangeGuard],
    children: [
      { path: 'notifications', loadChildren: () => import('./features/notifications/routes').then((module) => module.NOTIFICATION_ROUTES) },
      { path: '', loadChildren: () => import('./features/dashboard/routes').then((module) => module.DASHBOARD_ROUTES) },
      { path: 'demandes', loadChildren: () => import('./features/demandes/routes').then((module) => module.DEMANDES_ROUTES) },
      { path: 'gestion', loadChildren: () => import('./features/backoffice/routes').then((module) => module.GESTION_ROUTES) },
      { path: 'missions', loadChildren: () => import('./features/backoffice/routes').then((module) => module.MISSIONS_ROUTES) },
    ],
  },
  {
    path: 'administration',
    canActivate: [AuthGuard, PasswordChangeGuard, RoleGuard],
    data: { roles: ['super_admin'] },
    loadChildren: () => import('./features/administration/routes').then((module) => module.ADMINISTRATION_ROUTES),
  },
  { path: '**', title: 'Page introuvable', redirectTo: '' },
];
