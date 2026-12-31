import { Component, OnInit } from '@angular/core';
import { inject, Injectable , ChangeDetectorRef} from '@angular/core';
import { VehicleService } from '../../../../core/services/vehicle.service';
import { VehicleModel } from '../../../../core/models/vehicle.model';


@Component({
  selector: 'app-vehicle-list',
  standalone: false,
  templateUrl: './vehicle-list.html',
  styleUrl: './vehicle-list.scss',
})
export class VehicleList implements OnInit {
  private vehicleService = inject(VehicleService);
  private cdr = inject(ChangeDetectorRef);

  vehicles: VehicleModel[] = [];
  loading = true;
  error = '';

  ngOnInit(): void {
    this.vehicleService.getVehicles().subscribe({
      next: (data) => {
        this.vehicles = data;
        this.loading = false;

        console.log('Vehicles loaded:', this.vehicles);

        this.cdr.detectChanges();
      },

      error: (err) => {
        this.error = 'Unable to load vehicles.';
        this.loading = false;

        console.error('Error loading vehicles:', err);

        this.cdr.detectChanges();
      },
    });
  }
}
