import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ClientService } from '../../../core/services/client.service';
import { PermissionService } from '../../../core/services/permission.service';
import { Client } from '../../../core/models/client.model';
import { NavbarComponent } from '../../../shared/components/navbar/navbar.component';
import { SidebarComponent } from '../../../shared/components/sidebar/sidebar.component';

@Component({
  selector: 'app-client-list',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule, NavbarComponent, SidebarComponent],
  templateUrl: './client-list.component.html',
  styleUrls: ['./client-list.component.css']
})
export class ClientListComponent implements OnInit {
  clients: Client[] = [];
  filteredClients: Client[] = [];
  searchKeyword = '';
  isLoading = true;

  // Permissions
  canCreate = false;
  canEdit = false;
  canDelete = false;
  isReadOnly = false;

  constructor(
    private clientService: ClientService,
    private permissionService: PermissionService
  ) {}

  ngOnInit(): void {
    this.loadPermissions();
    this.loadClients();
  }

  loadPermissions(): void {
    this.canCreate = this.permissionService.canCreate();
    this.canEdit = this.permissionService.canEdit();
    this.canDelete = this.permissionService.canDelete();
    this.isReadOnly = this.permissionService.canViewOnly();
  }

  loadClients(): void {
    this.clientService.getAll().subscribe({
      next: (data) => {
        this.clients = data;
        this.filteredClients = data;
        this.isLoading = false;
      },
      error: (err) => {
        console.error(err);
        this.isLoading = false;
      }
    });
  }

  search(): void {
    if (!this.searchKeyword.trim()) {
      this.filteredClients = this.clients;
      return;
    }
    this.clientService.search(this.searchKeyword).subscribe({
      next: (data) => this.filteredClients = data,
      error: (err) => console.error(err)
    });
  }

  deleteClient(id: number): void {
    if (!this.canDelete) {
      alert('Vous n\'avez pas les permissions pour supprimer des clients');
      return;
    }
    if (!confirm('Supprimer ce client ?')) return;
    this.clientService.delete(id).subscribe({
      next: () => {
        this.loadClients();
        alert('Client supprimé avec succès');
      },
      error: (err) => alert('Erreur: ' + err.message)
    });
  }
}
