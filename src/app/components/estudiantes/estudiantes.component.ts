import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Estudiante } from '../../models/estudiante.model';
import { Carrera } from '../../models/carrera.model';
import { EstudianteService } from '../../services/estudiante.service';
import { CarreraService } from '../../services/carrera.service';

declare var bootstrap: any;

@Component({
  selector: 'app-estudiantes',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './estudiantes.component.html',
  styleUrls: ['./estudiantes.component.css']
})
export class EstudiantesComponent implements OnInit {
  estudiantes: Estudiante[] = [];
  carreras: Carrera[] = [];
  estudianteSeleccionado: Estudiante = {
    id: 0,
    nombre: '',
    apellido: '',
    fechaNacimiento: '',
    carreraCodigo: 0,
    carreraNombre: ''
  };
  modoEdicion: boolean = false;
  searchTerm: string = '';
  modal: any;

  constructor(
    private estudianteService: EstudianteService,
    private carreraService: CarreraService
  ) { 
    console.log('🎯 EstudiantesComponent inicializado');
  }

  ngOnInit(): void {
    console.log('🔄 ngOnInit - Cargando datos...');
    this.cargarEstudiantes();
    this.cargarCarreras();
  }

  cargarEstudiantes(): void {
    console.log('📡 Haciendo petición GET a /api/estudiantes');
    
    this.estudianteService.getEstudiantes().subscribe({
      next: (data) => {
        console.log('✅ Estudiantes recibidos:', data);
        this.estudiantes = [...data].sort(
          (a, b) => (a.id ?? 0) - (b.id ?? 0)
        );
      },
      error: (error) => {
        console.error('❌ Error al cargar estudiantes:', error);
        console.error('📋 Mensaje:', error.message);
        console.error('🔗 URL:', error.url);
        alert('Error al cargar estudiantes. Verifica que el backend esté corriendo en http://localhost:8080');
      }
    });
  }

  cargarCarreras(): void {
    console.log('📡 Haciendo petición GET a /api/carreras');
    
    this.carreraService.getCarreras().subscribe({
      next: (data) => {
        console.log('✅ Carreras recibidas para selector:', data);
        this.carreras = [...data].sort(
          (a, b) => (a.codigo ?? 0) - (b.codigo ?? 0)
        );
      },
      error: (error) => {
        console.error('❌ Error al cargar carreras:', error);
        alert('Error al cargar las carreras para el selector');
      }
    });
  }

  get estudiantesFiltrados(): Estudiante[] {
    if (!this.searchTerm) {
      return this.estudiantes;
    }
    return this.estudiantes.filter(estudiante =>
      estudiante.nombre.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
      estudiante.apellido.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
      estudiante.carreraNombre.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
  }

  abrirModalNuevo(): void {
    this.modoEdicion = false;
    this.estudianteSeleccionado = {
      id: 0,
      nombre: '',
      apellido: '',
      fechaNacimiento: '',
      carreraCodigo: 0,
      carreraNombre: ''
    };
    this.mostrarModal();
  }

  abrirModalEditar(estudiante: Estudiante): void {
    this.modoEdicion = true;
    this.estudianteSeleccionado = { ...estudiante };
    this.mostrarModal();
  }

  mostrarModal(): void {
    const modalElement = document.getElementById('estudianteModal');
    if (modalElement) {
      this.modal = new bootstrap.Modal(modalElement);
      this.modal.show();
    }
  }

  cerrarModal(): void {
    if (this.modal) {
      this.modal.hide();
      const backdrop = document.querySelector('.modal-backdrop');
      if (backdrop) {
        backdrop.remove();
      }
      document.body.classList.remove('modal-open');
      document.body.style.removeProperty('overflow');
      document.body.style.removeProperty('padding-right');
    }
  }

  guardarEstudiante(): void {
    console.log('💾 Guardando estudiante:', this.estudianteSeleccionado);
    if (!this.estudianteSeleccionado.nombre || this.estudianteSeleccionado.nombre.trim() === '') {
      alert('El nombre es obligatorio');
      return;
    }
    
    if (!this.estudianteSeleccionado.apellido || this.estudianteSeleccionado.apellido.trim() === '') {
      alert('El apellido es obligatorio');
      return;
    }
    
    if (!this.estudianteSeleccionado.fechaNacimiento) {
      alert('La fecha de nacimiento es obligatoria');
      return;
    }
    
    if (this.estudianteSeleccionado.carreraCodigo === 0) {
      alert('Debe seleccionar una carrera');
      return;
    }
    const carreraSeleccionada = this.carreras.find(c => c.codigo === Number(this.estudianteSeleccionado.carreraCodigo));
    if (carreraSeleccionada) {
      this.estudianteSeleccionado.carreraNombre = carreraSeleccionada.nombre;
    }

    if (this.modoEdicion) {
      this.estudianteService.updateEstudiante(this.estudianteSeleccionado.id, this.estudianteSeleccionado).subscribe({
        next: () => {
          console.log('✅ Estudiante actualizado');
          this.cargarEstudiantes();
          this.cerrarModal();
        },
        error: (error) => {
          console.error('❌ Error al actualizar estudiante:', error);
          alert('Error al actualizar el estudiante');
        }
      });
    } else {
      this.estudianteService.createEstudiante(this.estudianteSeleccionado).subscribe({
        next: () => {
          console.log('✅ Estudiante creado');
          this.cargarEstudiantes();
          this.cerrarModal();
        },
        error: (error) => {
          console.error('❌ Error al crear estudiante:', error);
          alert('Error al crear el estudiante');
        }
      });
    }
  }

  eliminarEstudiante(id: number): void {
    if (confirm('¿Está seguro de eliminar este estudiante?')) {
      console.log('🗑️ Eliminando estudiante:', id);
      
      this.estudianteService.deleteEstudiante(id).subscribe({
        next: () => {
          console.log('✅ Estudiante eliminado');
          this.cargarEstudiantes();
        },
        error: (error) => {
          console.error('❌ Error al eliminar estudiante:', error);
          alert('Error al eliminar el estudiante');
        }
      });
    }
  }
}
