import { Routes } from '@angular/router';

import { CarrerasListComponent } from './components/carreras/carreras-list.component';
import { CarrerasFormComponent } from './components/carreras/carreras-form.component';
import { EstudiantesListComponent } from './components/estudiantes/estudiantes-list.component';
import { EstudiantesFormComponent } from './components/estudiantes/estudiantes-form.component';

export const routes: Routes = [
  { path: '', redirectTo: 'carreras', pathMatch: 'full' },
  { path: 'carreras', component: CarrerasListComponent, title: 'Carreras' },
  { path: 'carreras/nuevo', component: CarrerasFormComponent, title: 'Nueva carrera' },
  { path: 'carreras/:id', component: CarrerasFormComponent, title: 'Editar carrera' },
  { path: 'estudiantes', component: EstudiantesListComponent, title: 'Estudiantes' },
  { path: 'estudiantes/nuevo', component: EstudiantesFormComponent, title: 'Nuevo estudiante' },
  { path: 'estudiantes/:id', component: EstudiantesFormComponent, title: 'Editar estudiante' },
  { path: '**', redirectTo: 'carreras' }
];
