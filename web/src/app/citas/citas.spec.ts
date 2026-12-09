import { DOCUMENT } from '@angular/common';
import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap, provideRouter } from '@angular/router';
import { of } from 'rxjs';
import { vi } from 'vitest';
import { ReservaApi } from '../reserva-api';
import { CitasComponent } from './citas';

describe('CitasComponent customer view', () => {
  it('loads and displays only appointments for the requested phone', async () => {
    const consultarPorTelefono = vi.fn().mockReturnValue(of([{
      id: 17,
      servicio: 'Limpieza básica',
      fecha: '2099-12-31',
      hora: '14:00',
      estado: 'pendiente',
    }]));
    TestBed.configureTestingModule({
      imports: [CitasComponent],
      providers: [
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: {
            snapshot: {
              data: { consultaCliente: true },
              queryParamMap: convertToParamMap({}),
            },
          },
        },
        { provide: ReservaApi, useValue: { consultarPorTelefono } },
      ],
    });
    TestBed.inject(DOCUMENT).defaultView?.history.replaceState(
      { telefono: '0991234567' },
      '',
      '/consultar-citas',
    );

    const fixture = TestBed.createComponent(CitasComponent);
    fixture.detectChanges();
    await fixture.whenStable();

    const root = fixture.nativeElement as HTMLElement;
    expect(consultarPorTelefono).toHaveBeenCalledWith('0991234567');
    expect(root.querySelector('.cita-servicio')?.textContent).toContain('Limpieza básica');
    expect(root.querySelector('.estado-select')).toBeNull();
    expect(root.querySelector('.btn-eliminar')).toBeNull();
  });
});
