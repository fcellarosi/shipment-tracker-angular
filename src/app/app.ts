import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ShipmentList } from './shipment-list/shipment-list';

@Component({
  imports: [RouterOutlet, ShipmentList],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('shipment-tracker');
}
