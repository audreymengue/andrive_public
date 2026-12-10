import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { CoreService } from '../services/core.service';

/** Bloque une route si le profil connecté ne fait pas partie des profils autorisés. */
export const RoleGuard: CanActivateFn = (route) => {
  const coreService = inject(CoreService);
  const router = inject(Router);
  const allowedRoles = route.data?.['roles'] as string[] | undefined;
  const requiredPermissions = route.data?.['permissions'] as string[] | undefined;

  const roleAllowed = !allowedRoles?.length || allowedRoles.some(role => coreService.hasRole(role));
  const permissionAllowed = !requiredPermissions?.length || requiredPermissions.some(permission => coreService.hasPermission(permission));

  if (roleAllowed && permissionAllowed) return true;

  return router.createUrlTree(['/dashboard']);
};
