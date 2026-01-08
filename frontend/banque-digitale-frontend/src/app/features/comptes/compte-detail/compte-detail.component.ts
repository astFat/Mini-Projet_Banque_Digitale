import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { CompteService } from '../../../core/services/compte.service';
import { CompteDTO } from '../../../core/models/compte.model';
import { Operation } from '../../../core/models/operation.model';
import { NavbarComponent } from '../../../shared/components/navbar/navbar.component';
import { SidebarComponent } from '../../../shared/components/sidebar/sidebar.component';
import { PermissionService } from '../../../core/services/permission.service';

@Component({
  selector: 'app-compte-detail',
  standalone: true,
  imports: [CommonModule, RouterModule, NavbarComponent, SidebarComponent],
  templateUrl: './compte-detail.component.html',
  styleUrls: ['./compte-detail.component.css']
})
export class CompteDetailComponent implements OnInit {
  compte: CompteDTO | null = null;
  operations: Operation[] = [];
  isLoading = true;
  canChangeStatus = false;

  constructor(
    private compteService: CompteService,
    private route: ActivatedRoute,
    private permissionService: PermissionService
  ) {}

  ngOnInit(): void {
    this.canChangeStatus = this.permissionService.isAdmin();
    const id = +this.route.snapshot.params['id'];
    this.loadCompte(id);
    this.loadOperations(id);
  }
  loadCompte(id: number): void {
    this.compteService.getDTO(id).subscribe({
      next: (data) => {
        this.compte = data;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Erreur:', err);
        this.isLoading = false;
      }
    });
  }

  loadOperations(id: number): void {
    this.compteService.getOperations(id).subscribe({
      next: (data) => {
        this.operations = data;
      },
      error: (err) => console.error('Erreur:', err)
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

  getOperationClass(type: string): string {
    return type === 'CREDIT' ? 'text-success' : 'text-danger';
  }

  getOperationIcon(type: string): string {
    return type === 'CREDIT' ? 'bi-arrow-down-circle' : 'bi-arrow-up-circle';
  }

  changeStatut(statut: string): void {
    if (!this.compte) return;

    if (confirm(`Voulez-vous ${statut === 'ACTIVATED' ? 'activer' : 'suspendre'} ce compte ?`)) {
      this.compteService.changeStatut(this.compte.id, statut).subscribe({
        next: () => {
          this.loadCompte(this.compte!.id);
          alert('Statut modifié avec succès');
        },
        error: (err) => {
          console.error('Erreur:', err);
          alert('Erreur lors du changement de statut');
        }
      });
    }
  }
}
