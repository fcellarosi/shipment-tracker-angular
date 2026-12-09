import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ShipmentFormZorro } from './shipment-form-zorro';

describe('ShipmentFormZorro', () => {
  let component: ShipmentFormZorro;
  let fixture: ComponentFixture<ShipmentFormZorro>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ShipmentFormZorro],
    }).compileComponents();

    fixture = TestBed.createComponent(ShipmentFormZorro);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
