import { TestBed } from '@angular/core/testing';
import * as L from 'leaflet';
import { ShipmentMap } from './shipment-map';
import { MOCK_SHIPMENTS } from '../testing/shipments.mock';

describe('ShipmentMap', () => {
  async function render(shipments = MOCK_SHIPMENTS) {
    const fixture = TestBed.createComponent(ShipmentMap);
    fixture.componentRef.setInput('shipments', shipments); // required input
    await fixture.whenStable();
    return fixture;
  }

  it('creates the Leaflet map once the view is rendered', async () => {
    const el: HTMLElement = (await render()).nativeElement;
    expect(el.querySelector('.leaflet-container')).not.toBeNull();
  });

  it('shows nothing on the map when no shipment matches', async () => {
    const el: HTMLElement = (await render([])).nativeElement;
    expect(el.querySelectorAll('.status-pin, .marker-cluster').length).toBe(0);
  });

  it('cleans up the Leaflet map when the component is destroyed', async () => {
    const remove = vi.spyOn(L.Map.prototype, 'remove');
    const fixture = await render();

    fixture.destroy();
    expect(remove).toHaveBeenCalledTimes(1); // no leaked listeners when leaving the page
  });
});