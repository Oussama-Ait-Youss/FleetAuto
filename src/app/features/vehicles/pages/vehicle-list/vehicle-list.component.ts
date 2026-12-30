import { Component, OnInit } from '@angular/core';
import { VehicleService } from '../../../../core/services/vehicle.service';
import { Vehicle } from '../../../../core/models/vehicle.model';
import { finalize } from 'rxjs';

@Component({
  selector: 'app-vehicle-list',
  standalone: false,
  templateUrl: './vehicle-list.component.html',
  styleUrl: './vehicle-list.component.scss',
})
export class VehicleListComponent implements OnInit {
  vehicles: Vehicle[] = [];
  loading = false;
  error = '';

  constructor(private vehicleService: VehicleService) {}

  ngOnInit(): void {
    console.log('VehicleListComponent initialized');
    this.loadVehicles();
  }

  loadVehicles(): void {
    console.log('Loading vehicles...');

    this.loading = true;
    this.error = '';

    this.vehicleService
      .getVehicles()
      .pipe(
        finalize(() => {
          console.log('HTTP request finished');
          this.loading = false;
        }),
      )
      .subscribe({
        next: (data) => {
          console.log('Vehicles received:', data);
          this.vehicles = data;
        },
        error: (err) => {
          console.error('HTTP request failed:', err);
          this.error = 'Failed to load vehicles.';
        },
      });
  }
}
