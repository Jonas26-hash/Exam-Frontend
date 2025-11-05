import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CarreraService } from '../../services/carrera.service';
import { Carrera } from '../../models/carrera.model';

@Component({
  selector: 'app-carreras-list',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './carreras-list.component.html',
  styleUrls: ['./carreras-list.component.css']
})
export class CarrerasListComponent implements OnInit {
  private service = inject(CarreraService);
  data: Carrera[] = [];
  filtered: Carrera[] = [];
  q = '';
  msg = '';
  err = false;

  ngOnInit() { this.load(); }

  load() {
    this.service.list().subscribe({
      next: rows => { this.data = rows; this.filtered = rows; },
      error: () => { this.err = true; this.msg = 'Error cargando carreras'; }
    });
  }

  filter() {
    const q = this.q.toLowerCase();
    this.filtered = this.data.filter(x => !q ||
      x.nombre.toLowerCase().includes(q) || String(x.codigo).includes(q));
  }

  onDelete(c: Carrera) {
    if (!confirm(`¿Eliminar carrera "${c.nombre}"?`)) return;
    this.msg = ''; this.err = false;
    this.service.remove(c.codigo!).subscribe({
      next: () => { this.msg = 'Carrera eliminada'; this.load(); },
      error: (e) => {
        this.err = true;
        this.msg = e?.error?.error === 'FK_CONSTRAINT'
          ? 'No se puede eliminar: hay estudiantes asociados.'
          : 'No se pudo eliminar la carrera.';
      }
    });
  }
}
