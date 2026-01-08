import { Injectable } from '@angular/core';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class PermissionService {
  constructor(private authService: AuthService) {}

  isAdmin(): boolean {
    const user = this.authService.getCurrentUser();
    return user?.role === 'ROLE_ADMIN';
  }

  isUser(): boolean {
    const user = this.authService.getCurrentUser();
    return user?.role === 'ROLE_USER';
  }

  canCreate(): boolean {
    return this.isAdmin();
  }

  canEdit(): boolean {
    return this.isAdmin();
  }

  canDelete(): boolean {
    return this.isAdmin();
  }

  canPerformOperations(): boolean {
    return this.isAdmin();
  }

  canViewOnly(): boolean {
    return this.isUser();
  }

  getUserRole(): string {
    const user = this.authService.getCurrentUser();
    return user?.role || '';
  }
}
