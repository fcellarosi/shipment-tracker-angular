import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ShipmentList } from './shipment-list/shipment-list';
import { ShipmentForm } from './shipment-form/shipment-form';

@Component({
  imports: [RouterOutlet, ShipmentList, ShipmentForm],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('shipment-tracker');
}
