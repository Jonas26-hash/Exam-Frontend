import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Carrera } from '../models/carrera.model';

@Injectable({ providedIn: 'root' })
export class CarreraService {
  private http = inject(HttpClient);

  private url = 'http://localhost:8080/api/carreras';

  list(): Observable<Carrera[]> {
    return this.http.get<Carrera[]>(this.url);
  }

  get(id: number): Observable<Carrera> {
    return this.http.get<Carrera>(`${this.url}/${id}`);
  }

  create(body: Partial<Carrera>): Observable<Carrera> {
    return this.http.post<Carrera>(this.url, body);
  }

  update(id: number, body: Partial<Carrera>): Observable<Carrera> {
    return this.http.put<Carrera>(`${this.url}/${id}`, body);
  }

  remove(id: number) {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
}
