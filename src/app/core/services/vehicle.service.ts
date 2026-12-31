import { inject,Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { VehicleModel } from '../models/vehicle.model';

@Injectable({
  providedIn: 'root',
})
export class VehicleService {

  private http  = inject(HttpClient);


  getVehicles():Observable<VehicleModel[]>{
    return this.http.get<VehicleModel[]>(`http://localhost:3000/vehicles`);
  }




}
