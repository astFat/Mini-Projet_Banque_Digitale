import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { CompteService } from '../../../core/services/compte.service';
import { ClientService } from '../../../core/services/client.service';
import { CreateCompteRequest } from '../../../core/models/compte.model';
import { Client } from '../../../core/models/client.model';
import { NavbarComponent } from '../../../shared/components/navbar/navbar.component';
import { SidebarComponent } from '../../../shared/components/sidebar/sidebar.component';

@Component({
  selector: 'app-compte-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, NavbarComponent, SidebarComponent],
  templateUrl: './compte-form.component.html',
  styleUrls: ['./compte-form.component.css']
})
export class CompteFormComponent implements OnInit {
  clients: Client[] = [];
  compte: CreateCompteRequest = {
    clientId: 0,
    solde: 0,
    type: 'COURANT',
    decouvert: 0,
    tauxInteret: 0
  };
  isLoading = false;
  errorMessage = '';

  constructor(
    private compteService: CompteService,
    private clientService: ClientService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadClients();
  }

  loadClients(): void {
    this.clientService.getAll().subscribe({
      next: (data) => {
        this.clients = data;
      },
      error: (err) => console.error('Erreur:', err)
    });
  }

  onSubmit(): void {
    if (!this.compte.clientId || this.compte.solde < 0) {
      this.errorMessage = 'Veuillez remplir correctement tous les champs';
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';

    this.compteService.create(this.compte).subscribe({
      next: () => {
        alert('Compte créé avec succès');
        this.router.navigate(['/comptes']);
      },
      error: (err) => {
        this.errorMessage = err.message || 'Erreur lors de la création';
        this.isLoading = false;
      }
    });
  }
}
