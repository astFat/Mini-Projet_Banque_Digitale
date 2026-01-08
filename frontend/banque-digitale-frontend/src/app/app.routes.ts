import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { adminGuard } from './core/guards/admin.guard';

export const routes: Routes = [
  {
    path: 'login',
    loadComponent: () => import('./features/auth/login/login.component')
      .then(m => m.LoginComponent)
  },
  {
    path: '',
    canActivate: [authGuard],
    children: [
      {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full'
      },
      {
        path: 'dashboard',
        loadComponent: () => import('./features/dashboard/dashboard.component')
          .then(m => m.DashboardComponent)
      },
      {
        path: 'clients',
        loadComponent: () => import('./features/clients/client-list/client-list.component')
          .then(m => m.ClientListComponent)
      },
      {
        path: 'clients/new',
        loadComponent: () => import('./features/clients/client-form/client-form.component')
          .then(m => m.ClientFormComponent),
        canActivate: [adminGuard]
      },
      {
        path: 'clients/edit/:id',
        loadComponent: () => import('./features/clients/client-form/client-form.component')
          .then(m => m.ClientFormComponent),
        canActivate: [adminGuard]
      },
      {
        path: 'comptes',
        loadComponent: () => import('./features/comptes/compte-list/compte-list.component')
          .then(m => m.CompteListComponent)
      },
      {
        path: 'comptes/new',
        loadComponent: () => import('./features/comptes/compte-form/compte-form.component')
          .then(m => m.CompteFormComponent),
        canActivate: [adminGuard]
      },
      {
        path: 'comptes/:id',
        loadComponent: () => import('./features/comptes/compte-detail/compte-detail.component')
          .then(m => m.CompteDetailComponent)
      },
      {
        path: 'operations',
        loadComponent: () => import('./features/operations/operation-form/operation-form.component')
          .then(m => m.OperationFormComponent),
        canActivate: [adminGuard]
      }
    ]
  },
  {
    path: '**',
    redirectTo: 'dashboard'
  }
];
