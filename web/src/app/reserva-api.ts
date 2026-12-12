import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../environments/environment';

export type EstadoReserva =
  | 'pendiente'
  | 'confirmada'
  | 'atendida'
  | 'cancelada';

export interface Reserva {
  id: number;
  nombre: string;
  telefono: string | null;
  servicio: string;
  fecha: string | null;
  hora: string | null;
  numeroComprobante: string | null;
  banco: string | null;
  notas: string | null;
  estado: EstadoReserva;
}

export interface NuevaReserva {
  nombre: string;
  telefono: string;
  servicio: string;
  fecha: string;
  hora: string;
  numeroComprobante: string;
  banco: string;
  notas: string;
}

export interface ConsultaCita {
  id: number;
  servicio: string;
  fecha: string | null;
  hora: string | null;
  estado: EstadoReserva;
}

@Injectable({ providedIn: 'root' })
export class ReservaApi {
  private readonly http = inject(HttpClient);
  private readonly url = `${environment.apiUrl}/reservas`;

  listar() {
    return this.http.get<Reserva[]>(this.url);
  }

  consultarDisponibilidad(fecha: string) {
    return this.http.get<{ ocupados: string[] }>(`${this.url}/disponibilidad`, {
      params: { fecha },
    });
  }

  consultarPorTelefono(telefono: string) {
    return this.http.get<ConsultaCita[]>(`${this.url}/cliente`, {
      params: { telefono },
    });
  }

  agregar(reserva: NuevaReserva) {
    return this.http.post<Reserva>(this.url, reserva);
  }

  eliminar(id: number) {
    return this.http.delete<void>(`${this.url}/${id}`);
  }

  cambiarEstado(id: number, estado: EstadoReserva) {
    return this.http.put<{ mensaje: string }>(
      `${this.url}/${id}/estado`,
      { estado },
    );
  }
}