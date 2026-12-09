import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ShipmentFormMaterial } from './shipment-form-material';

describe('ShipmentFormMaterial', () => {
  let component: ShipmentFormMaterial;
  let fixture: ComponentFixture<ShipmentFormMaterial>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ShipmentFormMaterial],
    }).compileComponents();

    fixture = TestBed.createComponent(ShipmentFormMaterial);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
