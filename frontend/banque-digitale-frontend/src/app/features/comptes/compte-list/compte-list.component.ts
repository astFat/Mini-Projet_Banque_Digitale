import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { CompteService } from '../../../core/services/compte.service';
import { CompteDTO } from '../../../core/models/compte.model';
import { NavbarComponent } from '../../../shared/components/navbar/navbar.component';
import { SidebarComponent } from '../../../shared/components/sidebar/sidebar.component';
import { PermissionService } from '../../../core/services/permission.service';

@Component({
  selector: 'app-compte-list',
  standalone: true,
  imports: [CommonModule, RouterModule, NavbarComponent, SidebarComponent],
  templateUrl: './compte-list.component.html',
  styleUrls: ['./compte-list.component.css']
})
export class CompteListComponent implements OnInit {
  comptes: CompteDTO[] = [];
  isLoading = true;
  canCreate = false;
  isReadOnly = false;

  constructor(
    private compteService: CompteService,
    private permissionService: PermissionService
  ) {}

  ngOnInit(): void {
    this.canCreate = this.permissionService.canCreate();
    this.isReadOnly = this.permissionService.canViewOnly();
    this.loadComptes();
  }


  loadComptes(): void {
    this.compteService.getAllDTOs().subscribe({
      next: (data) => {
        this.comptes = data;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Erreur:', err);
        this.isLoading = false;
      }
    });
  }

  getStatutClass(statut: string): string {
    switch(statut) {
      case 'ACTIVATED': return 'badge bg-success';
      case 'SUSPENDED': return 'badge bg-danger';
      case 'CREATED': return 'badge bg-warning';
      default: return 'badge bg-secondary';
    }
  }

  getTypeIcon(type: string): string {
    return type === 'COURANT' ? 'bi-wallet2' : 'bi-piggy-bank';
  }
}
