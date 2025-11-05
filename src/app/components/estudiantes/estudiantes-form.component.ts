import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { EstudianteService } from '../../services/estudiante.service';
import { CarreraService } from '../../services/carrera.service';
import { Estudiante } from '../../models/estudiante.model';
import { Carrera } from '../../models/carrera.model';

@Component({
  selector: 'app-estudiantes-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './estudiantes-form.component.html',
  styleUrls: ['./estudiantes-form.component.css']
})
export class EstudiantesFormComponent implements OnInit {
  private service = inject(EstudianteService);
  private carreraService = inject(CarreraService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  id?: number;
  carreras: Carrera[] = [];
  selectedCodigo?: number;
  model: Estudiante = { nombre:'', apellido:'', fechaNacimiento:'', carrera: { codigo: 0 } };
  msg = ''; err = false; submitted = false;

  ngOnInit(){
    const p = this.route.snapshot.paramMap.get('id');
    this.id = p ? Number(p) : undefined;

    this.carreraService.list().subscribe({ next: rows => this.carreras = rows });

    if(this.id){
      this.service.get(this.id).subscribe({ next: e => {
        this.model = {
          id: e.id,
          nombre: e.nombre,
          apellido: e.apellido,
          fechaNacimiento: e.fechaNacimiento,
          carrera: { codigo: e.carrera.codigo, nombre: e.carrera.nombre }
        };
        this.selectedCodigo = this.model.carrera.codigo;
      }});
    }
  }

  onSubmit(){
    this.submitted = true; this.msg=''; this.err=false;
    if(!this.model.nombre?.trim() || !this.model.apellido?.trim() || !this.model.fechaNacimiento || !this.selectedCodigo) return;

    const payload: Estudiante = {
      nombre: this.model.nombre.trim(),
      apellido: this.model.apellido.trim(),
      fechaNacimiento: this.model.fechaNacimiento,
      carrera: { codigo: this.selectedCodigo }
    };
    const obs = this.id ? this.service.update(this.id, payload) : this.service.create(payload);
    obs.subscribe({
      next: () => this.router.navigate(['/estudiantes']),
      error: (e) => { this.err = true; this.msg = e?.error?.message || 'No se pudo guardar.'; }
    });
  }

  goBack(){ this.router.navigate(['/estudiantes']); }
}
