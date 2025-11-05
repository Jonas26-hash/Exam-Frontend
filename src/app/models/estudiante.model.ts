export interface Estudiante {
  id?: number;
  nombre: string;
  apellido: string;
  fechaNacimiento: string;  // ISO: yyyy-mm-dd
  carrera: { codigo: number; nombre?: string };
}
