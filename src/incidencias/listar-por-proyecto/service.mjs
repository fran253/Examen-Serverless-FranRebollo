import { listarPorProyectoRepository } from './repository.mjs';

export async function listarPorProyectoService(proyectoId, prioridad, ubicacion) {
  const incidencias = await listarPorProyectoRepository(proyectoId, prioridad, ubicacion);

  return incidencias.map(({ id, descripcion, prioridad, ubicacion }) => ({ id, descripcion, prioridad, ubicacion }));
}
