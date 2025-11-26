import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';

interface VehicleAPI {
  id: number;
  vehicle: string;
  volumetotal: number;
  connected: number;
  softwareUpdates: number;
  img: string;
}

interface VehicleDataAPI {
  id: number;
  odometro: number;
  nivelCombustivel: number;
  status: string;
  lat: number;
  long: number;
}

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    HttpClientModule,
    FormsModule,
    RouterLink,
    RouterLinkActive
  ],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {

  menuAberto = false;

  constructor(private router: Router, private http: HttpClient) {}

  alternarMenu() {
    this.menuAberto = !this.menuAberto;
  }

  fecharMenu() {
    this.menuAberto = false;
  }

  sair() {
    this.router.navigate(['/']);
  }

  // ---------- LISTA DE VEÍCULOS ----------
  availableVehicles: VehicleAPI[] = [];
  selectedVehicleId: number | null = null;

  totalSales: number | null = null;
  connectedVehicles: number | null = null;
  updatedSoftwareVehicles: number | null = null;
  selectedVehicleImage: string | null = null;

  // ---------- BUSCA DE VIN ----------
  searchCodeTerm: string = '';
  vehicleData: VehicleDataAPI | null = null;
  searched = false;

  ngOnInit(): void {
    this.loadVehicles();
  }

  // ============================================
  //   GET /vehicles → CARREGA LISTA NA TELA
  // ============================================
  loadVehicles() {
    this.http.get<{ vehicles: VehicleAPI[] }>('http://localhost:3001/vehicles')
      .subscribe({
        next: (res) => {
          this.availableVehicles = res.vehicles;
        },
        error: () => {
          console.error('Erro ao carregar veículos');
        }
      });
  }

  // ============================================
  //   SELECIONA VEÍCULO DA LISTA
  // ============================================
  selectVehicleModel() {
    const v = this.availableVehicles.find(x => x.id === Number(this.selectedVehicleId));

    if (v) {
      this.selectedVehicleImage = v.img;
      this.totalSales = v.volumetotal;
      this.connectedVehicles = v.connected;
      this.updatedSoftwareVehicles = v.softwareUpdates;
    } else {
      this.clearVehicleDetails();
    }
  }

  clearVehicleDetails() {
    this.selectedVehicleImage = null;
    this.totalSales = null;
    this.connectedVehicles = null;
    this.updatedSoftwareVehicles = null;
  }

  // =================================================
  //   POST /vehicleData → BUSCA POR VIN
  // =================================================
  searchVehicleData() {
    this.searched = true;

    this.http.post<VehicleDataAPI>('http://localhost:3001/vehicleData', {
      vin: this.searchCodeTerm
    })
    .subscribe({
      next: (data) => {
        this.vehicleData = data;
      },
      error: () => {
        this.vehicleData = null;
      }
    });
  }

}
