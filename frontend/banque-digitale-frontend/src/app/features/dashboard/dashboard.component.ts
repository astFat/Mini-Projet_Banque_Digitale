import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { BaseChartDirective } from 'ng2-charts';
import { ChartConfiguration, ChartData, ChartType } from 'chart.js';
import { DashboardService } from '../../core/services/dashboard.service';
import { CompteService } from '../../core/services/compte.service';
import { OperationService } from '../../core/services/operation.service';
import { DashboardStats } from '../../core/models/dashboard.model';
import { NavbarComponent } from '../../shared/components/navbar/navbar.component';
import { SidebarComponent } from '../../shared/components/sidebar/sidebar.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule, NavbarComponent, SidebarComponent, BaseChartDirective],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  @ViewChild(BaseChartDirective) chart?: BaseChartDirective;

  stats: DashboardStats | null = null;
  isLoading = true;

  // Données pour les graphiques
  comptesData: any[] = [];
  operationsData: any[] = [];

  public barChartType: ChartType = 'bar';
  public barChartData: ChartData<'bar'> = {
    labels: [],
    datasets: []
  };
  public barChartOptions: ChartConfiguration['options'] = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: true,
        position: 'top',
      },
      title: {
        display: true,
        text: 'Répartition des Comptes par Type',
        font: { size: 16, weight: 'bold' }
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: { stepSize: 1 }
      }
    }
  };

  public doughnutChartType: ChartType = 'doughnut';
  public doughnutChartData: ChartData<'doughnut'> = {
    labels: [],
    datasets: []
  };
  public doughnutChartOptions: ChartConfiguration['options'] = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: true,
        position: 'bottom',
      },
      title: {
        display: true,
        text: 'État des Comptes',
        font: { size: 16, weight: 'bold' }
      }
    }
  };

  public lineChartType: ChartType = 'line';
  public lineChartData: ChartData<'line'> = {
    labels: [],
    datasets: []
  };
  public lineChartOptions: ChartConfiguration['options'] = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: true,
        position: 'top',
      },
      title: {
        display: true,
        text: 'Évolution des Opérations',
        font: { size: 16, weight: 'bold' }
      }
    },
    scales: {
      y: {
        beginAtZero: true
      }
    }
  };

  constructor(
    private dashboardService: DashboardService,
    private compteService: CompteService,
    private operationService: OperationService
  ) {}

  ngOnInit(): void {
    this.loadStats();
    this.loadChartsData();
  }

  loadStats(): void {
    this.dashboardService.getStats().subscribe({
      next: (data) => {
        this.stats = data;
        this.updateDoughnutChart();
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Erreur chargement stats:', err);
        this.isLoading = false;
      }
    });
  }

  loadChartsData(): void {
    this.compteService.getAllDTOs().subscribe({
      next: (comptes) => {
        this.comptesData = comptes;
        this.updateBarChart();
      },
      error: (err) => console.error('Erreur comptes:', err)
    });

    this.operationService.getAllDTOs().subscribe({
      next: (operations) => {
        this.operationsData = operations;
        this.updateLineChart();
      },
      error: (err) => console.error('Erreur opérations:', err)
    });
  }

  updateBarChart(): void {
    const courantCount = this.comptesData.filter(c => c.type === 'COURANT').length;
    const epargneCount = this.comptesData.filter(c => c.type === 'EPARGNE').length;

    this.barChartData = {
      labels: ['Compte Courant', 'Compte Épargne'],
      datasets: [
        {
          label: 'Nombre de comptes',
          data: [courantCount, epargneCount],
          backgroundColor: ['#1e3a5f', 'rgba(25,97,135,0.38)'],  // Navy blue & Green
          borderColor: ['#1e3a5f', 'rgba(25,60,135,0.31)'],
          borderWidth: 2
        }
      ]
    };
  }

  updateDoughnutChart(): void {
    if (!this.stats) return;

    this.doughnutChartData = {
      labels: ['Actifs', 'Suspendus', 'Créés'],
      datasets: [
        {
          data: [
            this.stats.comptesActifs,
            this.stats.comptesSuspendus,
            this.stats.totalComptes - this.stats.comptesActifs - this.stats.comptesSuspendus
          ],
          backgroundColor: [
            '#0a135c',
            'rgba(31,48,67,0.5)',
            'rgba(40,58,82,0.8)'
          ],
          borderColor: [
            '#0a135c',
            '#1F304380',
            'rgba(25,54,96,0.8)'
          ],
          borderWidth: 2
        }
      ]
    };
  }

  updateLineChart(): void {
    const grouped = this.groupOperationsByDay();
    const labels = Object.keys(grouped).slice(-7);
    const credits = labels.map(day => grouped[day].credit);
    const debits = labels.map(day => grouped[day].debit);

    this.lineChartData = {
      labels: labels,
      datasets: [
        {
          label: 'Crédits',
          data: credits,
          borderColor: 'rgba(25,97,135,0.38)',
          backgroundColor: 'rgba(25,60,135,0.16)',
          tension: 0.4,
          fill: true
        },
        {
          label: 'Débits',
          data: debits,
          borderColor: '#0a135c',
          backgroundColor: 'rgba(10,19,92,0.77)',
          tension: 0.4,
          fill: true
        }
      ]
    };
  }

  groupOperationsByDay(): any {
    const grouped: any = {};

    this.operationsData.forEach(op => {
      const date = new Date(op.dateOp);
      const day = date.toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit' });

      if (!grouped[day]) {
        grouped[day] = { credit: 0, debit: 0 };
      }

      if (op.type === 'CREDIT') {
        grouped[day].credit += op.montant;
      } else {
        grouped[day].debit += op.montant;
      }
    });

    return grouped;
  }
}
