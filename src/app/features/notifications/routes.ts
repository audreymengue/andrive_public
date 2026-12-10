import { Routes } from '@angular/router';

export const NOTIFICATION_ROUTES: Routes = [
  { path: '', pathMatch: 'full', loadComponent: () => import('./notifications.page').then((module) => module.NotificationsPage), title: 'Notifications' },
];
