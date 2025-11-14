import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Carrera } from '../../models/carrera.model';
import { CarreraService } from '../../services/carrera.service';

declare var bootstrap: any;

@Component({
  selector: 'app-carreras',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './carreras.component.html',
  styleUrls: ['./carreras.component.css']
})
export class CarrerasComponent implements OnInit {
  carreras: Carrera[] = [];
  carreraSeleccionada: Carrera = { codigo: 0, nombre: '' };
  modoEdicion: boolean = false;
  searchTerm: string = '';
  modal: any;

  constructor(private carreraService: CarreraService) { 
    console.log('🎯 CarrerasComponent inicializado');
  }

  ngOnInit(): void {
    console.log('🔄 ngOnInit - Cargando carreras...');
    this.cargarCarreras();
  }

  cargarCarreras(): void {
    console.log('📡 Haciendo petición GET a /api/carreras');
    
    this.carreraService.getCarreras().subscribe({
      next: (data) => {
        console.log('✅ Carreras recibidas:', data);
        this.carreras = [...data].sort(
          (a, b) => (a.codigo ?? 0) - (b.codigo ?? 0)
        );
      },
      error: (error) => {
        console.error('❌ Error al cargar carreras:', error);
        console.error('📋 Mensaje:', error.message);
        console.error('🔗 URL:', error.url);
        alert('Error al cargar carreras. Verifica que el backend esté corriendo en http://localhost:8080');
      }
    });
  }

  get carrerasFiltradas(): Carrera[] {
    if (!this.searchTerm) {
      return this.carreras;
    }
    return this.carreras.filter(carrera =>
      carrera.nombre.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
      carrera.codigo.toString().includes(this.searchTerm)
    );
  }

  abrirModalNueva(): void {
    this.modoEdicion = false;
    this.carreraSeleccionada = { codigo: 0, nombre: '' };
    this.mostrarModal();
  }

  abrirModalEditar(carrera: Carrera): void {
    this.modoEdicion = true;
    this.carreraSeleccionada = { ...carrera };
    this.mostrarModal();
  }

  mostrarModal(): void {
    const modalElement = document.getElementById('carreraModal');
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

  guardarCarrera(): void {
    console.log('💾 Guardando carrera:', this.carreraSeleccionada);
    
    if (!this.carreraSeleccionada.nombre || this.carreraSeleccionada.nombre.trim() === '') {
      alert('El nombre de la carrera es obligatorio');
      return;
    }

    if (this.modoEdicion) {
      this.carreraService.updateCarrera(this.carreraSeleccionada.codigo, this.carreraSeleccionada).subscribe({
        next: () => {
          console.log('✅ Carrera actualizada');
          this.cargarCarreras();
          this.cerrarModal();
        },
        error: (error) => {
          console.error('❌ Error al actualizar carrera:', error);
          alert('Error al actualizar la carrera');
        }
      });
    } else {
      this.carreraService.createCarrera(this.carreraSeleccionada).subscribe({
        next: () => {
          console.log('✅ Carrera creada');
          this.cargarCarreras();
          this.cerrarModal();
        },
        error: (error) => {
          console.error('❌ Error al crear carrera:', error);
          alert('Error al crear la carrera');
        }
      });
    }
  }

  eliminarCarrera(codigo: number): void {
    if (confirm('¿Está seguro de eliminar esta carrera?')) {
      console.log('🗑️ Eliminando carrera:', codigo);
      
      this.carreraService.deleteCarrera(codigo).subscribe({
        next: () => {
          console.log('✅ Carrera eliminada');
          this.cargarCarreras();
        },
        error: (error) => {
          console.error('❌ Error al eliminar carrera:', error);
          alert('Error al eliminar la carrera');
        }
      });
    }
  }
}
