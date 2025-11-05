import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { CarreraService } from '../../services/carrera.service';
import { Carrera } from '../../models/carrera.model';

@Component({
  selector: 'app-carreras-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './carreras-form.component.html',
  styleUrls: ['./carreras-form.component.css']
})
export class CarrerasFormComponent implements OnInit {
  private service = inject(CarreraService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  id?: number;
  model: Carrera = { nombre: '' };
  msg = ''; err = false; submitted = false;

  ngOnInit() {
    const p = this.route.snapshot.paramMap.get('id');
    this.id = p ? Number(p) : undefined;
    if (this.id) this.service.get(this.id).subscribe({ next: c => this.model = c });
  }

  onSubmit() {
    this.submitted = true; this.msg = ''; this.err = false;
    if (!this.model.nombre?.trim()) return;
    const obs = this.id
      ? this.service.update(this.id, { nombre: this.model.nombre })
      : this.service.create({ nombre: this.model.nombre });

    obs.subscribe({
      next: () => this.router.navigate(['/carreras']),
      error: (e) => {
        this.err = true;
        this.msg = e?.error?.error === 'UNIQUE_CONSTRAINT'
          ? 'Ya existe una carrera con ese nombre.'
          : 'No se pudo guardar.';
      }
    });
  }

  goBack(){ this.router.navigate(['/carreras']); }
}
