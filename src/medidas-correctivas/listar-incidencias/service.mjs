import { buscarIncidenciaRepository } from '../../incidencias/buscar-incidencia/repository.mjs';
import { listarIncidenciasRepository } from './repository.mjs';

export async function listarIncidenciasService(medidaId, prioridadMinima) {
  const filas = await listarIncidenciasRepository(medidaId);

  const resultado = [];
  for (const fila of filas) {
    const incidencia = await buscarIncidenciaRepository(fila.incidenciaId);
    if (!incidencia) continue;

    const { id, descripcion, prioridad, ubicacion } = incidencia;
    if (prioridad >= prioridadMinima) resultado.push({ id, descripcion, prioridad, ubicacion });
  }
  return resultado.sort((a, b) => b.prioridad - a.prioridad);
}
