import { Routes } from '@angular/router';
import { RoleGuard } from '../../core/guards/role.guard';

export const DEMANDES_ROUTES: Routes = [
  {
    path: 'transport',
    loadComponent: () => import('./views/demande-sortie/demande-sortie.page').then((module) => module.DemandeSortiePage),
    canActivate: [RoleGuard],
    data: { roles: ['agent', 'demandeur', 'super_admin'], title: 'Demande de transport', description: 'Créez et envoyez une demande de transport.' },
  },
  {
    path: 'historique',
    loadComponent: () => import('./views/historique-demandes/historique-demandes.page').then((module) => module.HistoriqueDemandesPage),
    canActivate: [RoleGuard],
    data: { roles: ['agent', 'demandeur', 'super_admin'], title: 'Historique des demandes' },
  },
  {
    path: 'suivi',
    loadComponent: () => import('./views/historique-demandes/historique-demandes.page').then((module) => module.HistoriqueDemandesPage),
    canActivate: [RoleGuard],
    data: { roles: ['agent', 'demandeur', 'super_admin'], title: 'Suivi de mes demandes', description: 'Consultez le statut et les détails de vos demandes de transport.' },
  },
  {
    path: ':id',
    loadComponent: () => import('./views/detail-demande/detail-demande.page').then((module) => module.DetailDemandePage),
    canActivate: [RoleGuard],
    data: { roles: ['agent', 'demandeur', 'dag', 'super_admin'], title: 'Détail de la demande' },
  },
];
