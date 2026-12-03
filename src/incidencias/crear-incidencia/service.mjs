import { NoEncontradoError } from '../../inscripciones/errores.mjs';
import { buscarProyectoRepository } from '../../proyectos/buscar-proyecto/repository.mjs';
import { crearIncidenciaRepository } from './repository.mjs';

export async function crearIncidenciaService(proyectoId, descripcion, prioridad, ubicacion) {
  const proyecto = await buscarProyectoRepository(proyectoId);
  if (!proyecto) throw new NoEncontradoError('Proyecto no encontrado');

  const incidencia = { id: Date.now(), descripcion, prioridad, ubicacion, proyectoId };
  await crearIncidenciaRepository(incidencia);
  return incidencia;
}
