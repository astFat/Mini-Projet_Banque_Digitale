import { inject } from '@angular/core';
import { Router, CanActivateFn } from '@angular/router';
import { PermissionService } from '../services/permission.service';

export const adminGuard: CanActivateFn = () => {
  const permissionService = inject(PermissionService);
  const router = inject(Router);

  if (permissionService.isAdmin()) {
    return true;
  }

  alert('Accès refusé, Seuls les administrateurs peuvent accéder à cette page');
  router.navigate(['/dashboard']);
  return false;
};
