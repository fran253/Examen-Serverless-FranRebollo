import { listarProyectosRepository } from './repository.mjs';

export async function listarProyectosService(minimo) {
  const proyectos = await listarProyectosRepository(minimo);
  return proyectos.sort((a, b) => b.horasEstimadas - a.horasEstimadas); // b - a = de mayor a menor
}
