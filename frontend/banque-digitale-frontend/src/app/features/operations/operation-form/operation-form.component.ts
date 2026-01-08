import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { OperationService } from '../../../core/services/operation.service';
import { CompteService } from '../../../core/services/compte.service';
import { PermissionService } from '../../../core/services/permission.service';
import { CompteBancaire } from '../../../core/models/compte.model';
import { OperationRequest, VirementRequest } from '../../../core/models/operation.model';
import { NavbarComponent } from '../../../shared/components/navbar/navbar.component';
import { SidebarComponent } from '../../../shared/components/sidebar/sidebar.component';

@Component({
  selector: 'app-operation-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, NavbarComponent, SidebarComponent],
  templateUrl: './operation-form.component.html',
  styleUrls: ['./operation-form.component.css']
})
export class OperationFormComponent implements OnInit {
  comptes: CompteBancaire[] = [];
  operationType: 'VERSEMENT' | 'RETRAIT' | 'VIREMENT' = 'VERSEMENT';

  operationSimple: OperationRequest = {
    compteId: 0,
    montant: 0,
    description: ''
  };

  virement: VirementRequest = {
    compteSource: 0,
    compteDestination: 0,
    montant: 0,
    description: ''
  };

  isLoading = false;
  errorMessage = '';
  successMessage = '';
  canPerformOperations = false;
  userRole = '';

  constructor(
    private operationService: OperationService,
    private compteService: CompteService,
    private permissionService: PermissionService // ✅ AJOUTÉ
  ) {}

  ngOnInit(): void {
    this.canPerformOperations = this.permissionService.canPerformOperations();
    this.userRole = this.permissionService.getUserRole();

    if (this.canPerformOperations) {
      this.loadComptes();
    }
  }

  loadComptes(): void {
    this.compteService.getAll().subscribe({
      next: (data) => {
        this.comptes = data;
      },
      error: (err) => console.error('Erreur:', err)
    });
  }

  onSubmit(): void {
    if (!this.canPerformOperations) {
      this.errorMessage = 'Vous n\'avez pas les permissions pour effectuer cette opération';
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';
    this.successMessage = '';

    let operation;

    switch(this.operationType) {
      case 'VERSEMENT':
        if (!this.operationSimple.compteId || this.operationSimple.montant <= 0) {
          this.errorMessage = 'Veuillez remplir tous les champs correctement';
          this.isLoading = false;
          return;
        }
        operation = this.operationService.versement(this.operationSimple);
        break;

      case 'RETRAIT':
        if (!this.operationSimple.compteId || this.operationSimple.montant <= 0) {
          this.errorMessage = 'Veuillez remplir tous les champs correctement';
          this.isLoading = false;
          return;
        }
        operation = this.operationService.retrait(this.operationSimple);
        break;

      case 'VIREMENT':
        if (!this.virement.compteSource || !this.virement.compteDestination || this.virement.montant <= 0) {
          this.errorMessage = 'Veuillez remplir tous les champs correctement';
          this.isLoading = false;
          return;
        }
        if (this.virement.compteSource === this.virement.compteDestination) {
          this.errorMessage = 'Les comptes source et destination doivent être différents';
          this.isLoading = false;
          return;
        }
        operation = this.operationService.virement(this.virement);
        break;

      default:
        this.isLoading = false;
        return;
    }

    operation.subscribe({
      next: () => {
        this.successMessage = `${this.operationType} effectué(e) avec succès !`;
        this.resetForm();
        this.isLoading = false;

        setTimeout(() => {
          this.successMessage = '';
        }, 3000);
      },
      error: (err) => {
        this.errorMessage = err.message || 'Une erreur est survenue';
        this.isLoading = false;
      }
    });
  }

  resetForm(): void {
    this.operationSimple = {
      compteId: 0,
      montant: 0,
      description: ''
    };
    this.virement = {
      compteSource: 0,
      compteDestination: 0,
      montant: 0,
      description: ''
    };
  }

  getCompteDisplay(compte: CompteBancaire): string {
    return `${compte.id} - ${compte.client.nom} (${compte.solde.toFixed(2)} MAD)`;
  }
}
