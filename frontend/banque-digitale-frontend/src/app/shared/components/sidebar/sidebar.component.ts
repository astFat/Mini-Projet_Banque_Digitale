import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css']
})
export class SidebarComponent implements OnInit {
  menuItems: any[] = [];

  private allMenuItems = [
    { path: '/dashboard', icon: 'bi-speedometer2', label: 'Dashboard', adminOnly: false },
    { path: '/clients', icon: 'bi-people', label: 'Clients', adminOnly: false },
    { path: '/comptes', icon: 'bi-wallet2', label: 'Comptes', adminOnly: false },
    { path: '/operations', icon: 'bi-arrow-left-right', label: 'Opérations', adminOnly: true }
  ];

  constructor(private authService: AuthService) {}

  ngOnInit(): void {
    this.loadMenuItems();
  }

  loadMenuItems(): void {
    const isAdmin = this.isAdmin();

    // Filtrer les items du menu selon le rôle de l'utilisateur
    this.menuItems = this.allMenuItems.filter(item => {
      if (item.adminOnly) {
        return isAdmin;
      }
      return true;
    });
  }

  isAdmin(): boolean {
    const userRole = this.authService.getUserRole();
    return userRole === 'ROLE_ADMIN';
  }
}
