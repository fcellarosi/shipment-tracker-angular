import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { ShipmentForm } from './shipment-form';
import { ShipmentsService } from '../shipment.service';

describe('ShipmentForm', () => {
  // A fake service: we only care that create() is (or isn't) called
  const service = { create: vi.fn() };

  function setup() {
    service.create.mockClear();
    TestBed.configureTestingModule({
      imports: [ShipmentForm],
      providers: [provideRouter([]), { provide: ShipmentsService, useValue: service }],
    });
    const navigate = vi.spyOn(TestBed.inject(Router), 'navigateByUrl').mockResolvedValue(true);
    const component = TestBed.createComponent(ShipmentForm).componentInstance;
    return { component, navigate };
  }

  it('does not save an invalid form and marks every field as touched', () => {
    const { component, navigate } = setup();
    component.submit();

    expect(service.create).not.toHaveBeenCalled();
    expect(navigate).not.toHaveBeenCalled();
    expect(component.form.controls.customer.touched).toBe(true);
  });

  it('does not save when origin and destination are the same city', () => {
    const { component } = setup();
    component.form.setValue({ customer: 'Falcon Pharma', origin: 'Dubai', destination: 'Dubai', eta: '2099-01-01' });
    component.submit();

    expect(service.create).not.toHaveBeenCalled();
  });

  it('saves a valid shipment and goes back to the list', () => {
    const { component, navigate } = setup();
    const value = { customer: 'Falcon Pharma', origin: 'Dubai', destination: 'Fujairah', eta: '2099-01-01' };
    component.form.setValue(value);
    component.submit();

    expect(service.create).toHaveBeenCalledWith(value);
    expect(navigate).toHaveBeenCalledWith('/shipments');
  });
});
