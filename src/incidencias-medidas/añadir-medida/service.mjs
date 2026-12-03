import { NoEncontradoError } from '../../inscripciones/errores.mjs';
import { buscarIncidenciaRepository } from '../../incidencias/buscar-incidencia/repository.mjs';
import { buscarMedidaRepository } from '../../medidas-correctivas/buscar-medida/repository.mjs';
import { anadirMedidaRepository } from './repository.mjs';

export async function anadirMedidaService(incidenciaId, medidaId) {
  const incidencia = await buscarIncidenciaRepository(incidenciaId);
  if (!incidencia) throw new NoEncontradoError('Incidencia no encontrada');

  const medida = await buscarMedidaRepository(medidaId);
  if (!medida) throw new NoEncontradoError('Medida no encontrada');

  const asignacion = { incidenciaId, medidaId, estado: 'pendiente' }; 
  await anadirMedidaRepository(asignacion);
  return asignacion;
}
