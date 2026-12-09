import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ShipmentTableMaterial } from './shipment-table-material';

describe('ShipmentTableMaterial', () => {
  let component: ShipmentTableMaterial;
  let fixture: ComponentFixture<ShipmentTableMaterial>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ShipmentTableMaterial],
    }).compileComponents();

    fixture = TestBed.createComponent(ShipmentTableMaterial);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
