import { TestBed } from '@angular/core/testing';
import { ShipmentTableMaterial } from './shipment-table-material';
import { MOCK_SHIPMENTS } from '../testing/shipments.mock';

describe('ShipmentTableMaterial', () => {
  async function render(shipments = MOCK_SHIPMENTS) {
    const fixture = TestBed.createComponent(ShipmentTableMaterial);
    fixture.componentRef.setInput('shipments', shipments);
    await fixture.whenStable();
    return fixture.nativeElement as HTMLElement;
  }

  it('renders one row per shipment, with route and formatted ETA', async () => {
    const el = await render();
    const rows = el.querySelectorAll('tr.mat-mdc-row');

    expect(rows.length).toBe(3);
    expect(rows[0].textContent).toContain('Jebel Ali → Abu Dhabi');
    expect(rows[0].textContent).toContain('10/12/2026');
  });

  it('shows the empty message when no shipment matches', async () => {
    const el = await render([]);
    expect(el.textContent).toContain('No shipments match your filters.');
  });
});
