import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Estudiante } from '../models/estudiante.model';

@Injectable({ providedIn: 'root' })
export class EstudianteService {
  private http = inject(HttpClient);
  private url = 'http://localhost:8080/api/estudiantes';

  list(): Observable<Estudiante[]> {
    return this.http.get<Estudiante[]>(this.url);
  }

  get(id: number): Observable<Estudiante> {
    return this.http.get<Estudiante>(`${this.url}/${id}`);
  }

  create(body: Partial<Estudiante>): Observable<Estudiante> {
    return this.http.post<Estudiante>(this.url, body);
  }

  update(id: number, body: Partial<Estudiante>): Observable<Estudiante> {
    return this.http.put<Estudiante>(`${this.url}/${id}`, body);
  }

  remove(id: number) {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
}
