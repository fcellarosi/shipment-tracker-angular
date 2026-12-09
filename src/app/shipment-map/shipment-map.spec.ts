import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ShipmentMap } from './shipment-map';

describe('ShipmentMap', () => {
  let component: ShipmentMap;
  let fixture: ComponentFixture<ShipmentMap>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ShipmentMap],
    }).compileComponents();

    fixture = TestBed.createComponent(ShipmentMap);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
