import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { vi } from 'vitest';
import { InicioComponent } from './index.component';

describe('InicioComponent', () => {
  let navigateByUrl: ReturnType<typeof vi.fn>;

  beforeEach(() => {
    navigateByUrl = vi.fn();
    TestBed.configureTestingModule({
      providers: [{ provide: Router, useValue: { navigateByUrl } }],
    });
  });

  it('opens and closes the mobile navigation, including with Escape', async () => {
    const fixture = TestBed.createComponent(InicioComponent);
    await fixture.whenStable();
    const root = fixture.nativeElement as HTMLElement;
    const button = root.querySelector<HTMLButtonElement>('.menu-toggle')!;
    const nav = root.querySelector<HTMLElement>('#navLinks')!;
    const focus = vi.spyOn(button, 'focus');

    expect(button.getAttribute('aria-expanded')).toBe('false');
    button.click();
    await fixture.whenStable();
    expect(button.getAttribute('aria-expanded')).toBe('true');
    expect(nav.classList.contains('is-open')).toBe(true);

    nav.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    await fixture.whenStable();
    expect(button.getAttribute('aria-expanded')).toBe('false');
    expect(nav.classList.contains('is-open')).toBe(false);
    expect(focus).toHaveBeenCalledOnce();

    button.click();
    await fixture.whenStable();
    nav.querySelector<HTMLAnchorElement>('a')!.click();
    await fixture.whenStable();
    expect(button.getAttribute('aria-expanded')).toBe('false');
  });

  it('filters cards and exposes the selected filter', async () => {
    const fixture = TestBed.createComponent(InicioComponent);
    await fixture.whenStable();
    const root = fixture.nativeElement as HTMLElement;
    const all = root.querySelector<HTMLButtonElement>('[data-target="faciales-grid"] [data-filter="all"]')!;
    const limpieza = root.querySelector<HTMLButtonElement>('[data-target="faciales-grid"] [data-filter="limpieza"]')!;
    const cards = Array.from(root.querySelectorAll<HTMLElement>('#faciales-grid .card'));

    limpieza.click();
    expect(limpieza.getAttribute('aria-pressed')).toBe('true');
    expect(all.getAttribute('aria-pressed')).toBe('false');
    expect(cards.some(card => card.hidden)).toBe(true);
    expect(cards.every(card => card.hidden === (card.dataset['cat'] !== 'limpieza'))).toBe(true);

    all.click();
    expect(all.getAttribute('aria-pressed')).toBe('true');
    expect(cards.every(card => !card.hidden)).toBe(true);
  });

  it('shows a dashboard link beside the reservation button in the header', async () => {
    const fixture = TestBed.createComponent(InicioComponent);
    await fixture.whenStable();
    const root = fixture.nativeElement as HTMLElement;
    const reservar = root.querySelector<HTMLAnchorElement>('.nav-cta')!;
    const dashboard = root.querySelector<HTMLAnchorElement>('.nav-dashboard')!;

    expect(reservar.getAttribute('href')).toBe('/reservar');
    expect(dashboard.getAttribute('href')).toBe('/dashboard');
    expect(reservar.nextElementSibling).toBe(dashboard);
  });

  it('opens the consultation modal and navigates to the phone-filtered appointments', async () => {
    const fixture = TestBed.createComponent(InicioComponent);
    await fixture.whenStable();
    const root = fixture.nativeElement as HTMLElement;
    root.querySelector<HTMLButtonElement>('.hero-cta-row button')!.click();
    fixture.detectChanges();

    const input = root.querySelector<HTMLInputElement>('#consulta-telefono')!;
    input.value = '0991234567';
    input.dispatchEvent(new Event('input', { bubbles: true }));
    root.querySelector<HTMLFormElement>('.consulta-form')!.dispatchEvent(
      new Event('submit', { bubbles: true, cancelable: true }),
    );
    await fixture.whenStable();

    expect(navigateByUrl).toHaveBeenCalledWith('/consultar-citas', {
      state: { telefono: '0991234567' },
    });
  });
});
