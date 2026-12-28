import { TestBed } from '@angular/core/testing';
import { StatusSummary } from './status-summary';
import { StatusFilter } from '../status-options';

describe('StatusSummary', () => {
  async function render(selected: StatusFilter) {
    const fixture = TestBed.createComponent(StatusSummary);
    fixture.componentRef.setInput('counts', {
      created: 1,
      in_transit: 5,
      delivered: 2,
      delayed: 3,
    });
    fixture.componentRef.setInput('selected', selected);
    const changed = vi.fn();
    fixture.componentInstance.selectedChange.subscribe(changed);
    await fixture.whenStable();
    const buttons = (fixture.nativeElement as HTMLElement).querySelectorAll('button');
    return { buttons, changed };
  }

  it('shows the total of each status and filters by the one pressed', async () => {
    const { buttons, changed } = await render('all');
    expect(buttons[1].textContent).toContain('In transit');
    expect(buttons[1].textContent).toContain('5');

    buttons[1].click();
    expect(changed).toHaveBeenCalledWith('in_transit');
  });

  it('removes the filter when the active status is pressed again', async () => {
    const { buttons, changed } = await render('delayed');
    expect(buttons[3].getAttribute('aria-pressed')).toBe('true');

    buttons[3].click();
    expect(changed).toHaveBeenCalledWith('all');
  });
});
