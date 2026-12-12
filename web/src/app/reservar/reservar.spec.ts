import { provideHttpClient } from '@angular/common/http';
import {
  HttpTestingController,
  provideHttpClientTesting,
} from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { ReservarComponent } from './reservar';

describe('ReservarComponent', () => {
  it('loads only occupied hours for the selected date', async () => {
    TestBed.configureTestingModule({
      imports: [ReservarComponent],
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
    const fixture = TestBed.createComponent(ReservarComponent);
    fixture.detectChanges();
    const http = TestBed.inject(HttpTestingController);
    const fecha = '2099-12-31';
    const root = fixture.nativeElement as HTMLElement;
    const campoFecha = root.querySelector<HTMLInputElement>('#fecha')!;

    campoFecha.value = fecha;
    campoFecha.dispatchEvent(new Event('input'));
    fixture.detectChanges();

    const solicitud = http.expectOne((request) =>
      request.url.endsWith('/reservas/disponibilidad')
      && request.params.get('fecha') === fecha
    );
    expect(solicitud.request.method).toBe('GET');
    solicitud.flush({ ocupados: ['08:00'] });
    await fixture.whenStable();
    fixture.detectChanges();

    const horaOcupada = root.querySelector<HTMLOptionElement>('option[value="08:00"]')!;
    const horaLibre = root.querySelector<HTMLOptionElement>('option[value="09:00"]')!;
    expect(horaOcupada.disabled).toBe(true);
    expect(horaLibre.disabled).toBe(false);
    http.verify();
  });

  it('accepts a suggested bank or a custom institution in the reservation summary', async () => {
    TestBed.configureTestingModule({
      imports: [ReservarComponent],
      providers: [provideHttpClient(), provideRouter([])],
    });
    const fixture = TestBed.createComponent(ReservarComponent);
    await fixture.whenStable();
    const root = fixture.nativeElement as HTMLElement;
    const nombre = root.querySelector<HTMLInputElement>('#nombre')!;
    const banco = root.querySelector<HTMLInputElement>('#banco')!;
    const sugerido = root.querySelector<HTMLOptionElement>('#bancos-ecuador option')!;

    expect(banco.getAttribute('list')).toBe('bancos-ecuador');
    nombre.value = 'Ana Pérez';
    nombre.dispatchEvent(new Event('input'));
    banco.value = sugerido.value;
    banco.dispatchEvent(new Event('input'));
    await fixture.whenStable();
    expect(root.querySelector('.resumen')?.textContent).toContain(`Banco: ${sugerido.value}`);

    banco.value = 'Cooperativa local';
    banco.dispatchEvent(new Event('input'));
    await fixture.whenStable();
    expect(root.querySelector('.resumen')?.textContent).toContain('Banco: Cooperativa local');
  });
});
