import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { AuthService } from '../services/auth.service';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const router = inject(Router);
  const authService = inject(AuthService);

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      let errorMessage = 'Une erreur est survenue';

      if (error.error instanceof ErrorEvent) {
        errorMessage = `Erreur: ${error.error.message}`;
      } else {
        if (error.status === 401) {
          authService.logout();
          router.navigate(['/login']);
          errorMessage = 'Session expirée. Veuillez vous reconnecter.';
        } else if (error.status === 403) {
          errorMessage = 'Accès non autorisé';
        } else if (error.status === 404) {
          errorMessage = 'Ressource non trouvée';
        } else if (error.error?.message) {
          errorMessage = error.error.message;
        } else {
          errorMessage = `Erreur ${error.status}: ${error.message}`;
        }
      }

      console.error('Erreur HTTP:', errorMessage);
      return throwError(() => new Error(errorMessage));
    })
  );
};
