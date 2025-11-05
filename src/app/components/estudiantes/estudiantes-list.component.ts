import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { EstudianteService } from '../../services/estudiante.service';
import { Estudiante } from '../../models/estudiante.model';

@Component({
  selector: 'app-estudiantes-list',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './estudiantes-list.component.html',
  styleUrls: ['./estudiantes-list.component.css']
})
export class EstudiantesListComponent implements OnInit {
  private service = inject(EstudianteService);
  data: Estudiante[] = [];
  filtered: Estudiante[] = [];
  q = '';
  msg = ''; err = false;

  ngOnInit(){ this.load(); }

  load(){
    this.service.list().subscribe({
      next: rows => { this.data = rows; this.filtered = rows; },
      error: () => { this.err = true; this.msg = 'Error cargando estudiantes'; }
    });
  }

  filter(){
    const q = this.q.toLowerCase();
    this.filtered = this.data.filter(x =>
      !q ||
      x.nombre.toLowerCase().includes(q) ||
      x.apellido.toLowerCase().includes(q) ||
      String(x.id).includes(q) ||
      (x.carrera?.nombre || '').toLowerCase().includes(q)
    );
  }

  onDelete(e: Estudiante){
    if (!confirm(`¿Eliminar estudiante "${e.nombre} ${e.apellido}"?`)) return;
    this.msg = ''; this.err = false;
    this.service.remove(e.id!).subscribe({
      next: () => { this.msg = 'Estudiante eliminado'; this.load(); },
      error: () => { this.err = true; this.msg = 'No se pudo eliminar.'; }
    });
  }
}
