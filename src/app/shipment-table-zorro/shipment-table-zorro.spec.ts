import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ShipmentTableZorro } from './shipment-table-zorro';

describe('ShipmentTableZorro', () => {
  let component: ShipmentTableZorro;
  let fixture: ComponentFixture<ShipmentTableZorro>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ShipmentTableZorro],
    }).compileComponents();

    fixture = TestBed.createComponent(ShipmentTableZorro);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
