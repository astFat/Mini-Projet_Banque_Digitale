import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { ClientService } from '../../../core/services/client.service';
import { Client } from '../../../core/models/client.model';
import { NavbarComponent } from '../../../shared/components/navbar/navbar.component';
import { SidebarComponent } from '../../../shared/components/sidebar/sidebar.component';

@Component({
  selector: 'app-client-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, NavbarComponent, SidebarComponent],
  templateUrl: './client-form.component.html',
  styleUrls: ['./client-form.component.css']
})
export class ClientFormComponent implements OnInit {
  client: Client = {
    nom: '',
    email: ''
  };
  isEditMode = false;
  isLoading = false;
  errorMessage = '';

  constructor(
    private clientService: ClientService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.params['id'];
    if (id) {
      this.isEditMode = true;
      this.loadClient(id);
    }
  }

  loadClient(id: number): void {
    this.clientService.getById(id).subscribe({
      next: (data) => {
        this.client = data;
      },
      error: (err) => {
        console.error('Erreur chargement client:', err);
        this.errorMessage = 'Impossible de charger le client';
      }
    });
  }

  onSubmit(): void {
    if (!this.client.nom || !this.client.email) {
      this.errorMessage = 'Veuillez remplir tous les champs';
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';

    const operation = this.isEditMode
      ? this.clientService.update(this.client.id!, this.client)
      : this.clientService.create(this.client);

    operation.subscribe({
      next: () => {
        alert(this.isEditMode ? 'Client modifié avec succès' : 'Client créé avec succès');
        this.router.navigate(['/clients']);
      },
      error: (err) => {
        this.errorMessage = err.message || 'Une erreur est survenue';
        this.isLoading = false;
      }
    });
  }
}
