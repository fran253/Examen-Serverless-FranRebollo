import { crearProyectoRepository } from './repository.mjs';

export async function crearProyectoService(nombre, horasEstimadas, departamento) {
  const proyecto = { id: Date.now(), nombre, horasEstimadas, departamento };
  await crearProyectoRepository(proyecto);
  return proyecto;
}
