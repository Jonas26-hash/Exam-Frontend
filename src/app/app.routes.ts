import { Routes } from '@angular/router';
import { CarrerasComponent } from './components/carreras/carreras.component';
import { EstudiantesComponent } from './components/estudiantes/estudiantes.component';

export const routes: Routes = [
  { path: '', redirectTo: '/carreras', pathMatch: 'full' },
  { path: 'carreras', component: CarrerasComponent },
  { path: 'estudiantes', component: EstudiantesComponent }
];