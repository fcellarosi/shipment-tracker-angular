import { TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { ShipmentList } from './shipment-list';
import { ShipmentsService } from '../shipment.service';
import { MOCK_SHIPMENTS } from '../testing/shipments.mock';

describe('ShipmentList', () => {
  beforeEach(() => {
    localStorage.clear();
    Element.prototype.scrollIntoView = vi.fn(); // jsdom has no layout, so it lacks this method
    TestBed.configureTestingModule({
      providers: [{ provide: ShipmentsService, useValue: { search: () => of(MOCK_SHIPMENTS) } }],
    });
  });

  async function render() {
    const fixture = TestBed.createComponent(ShipmentList);
    const el: HTMLElement = fixture.nativeElement;
    await vi.waitFor(() => expect(el.querySelectorAll('tr.mat-mdc-row').length).toBe(3));
    return { fixture, el };
  }

  it('counts the shipments of each status', async () => {
    const { el } = await render();
    const totals = Array.from(el.querySelectorAll('app-status-summary button')).map((b) =>
      b.textContent?.trim().replace(/\s+/g, ' '),
    );
    expect(totals).toEqual(['Created 0', 'In transit 1', 'Delivered 1', 'Delayed 1']);
  });

  it('shows the route on the map when a row is clicked, and hides it on a second click', async () => {
    const { fixture, el } = await render();
    const row = el.querySelector<HTMLElement>('tr.mat-mdc-row')!;
    const cityLabels = () =>
      Array.from(el.querySelectorAll('.leaflet-tooltip')).map((t) => t.textContent);

    row.click();
    await fixture.whenStable();
    expect(row.classList).toContain('is-selected');
    expect(cityLabels()).toEqual(['Jebel Ali', 'Abu Dhabi']);

    row.click();
    await fixture.whenStable();
    expect(row.classList).not.toContain('is-selected');
    expect(cityLabels()).toEqual([]);
  });
});
