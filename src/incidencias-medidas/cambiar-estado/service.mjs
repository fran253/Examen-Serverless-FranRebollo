import { cambiarEstadoRepository } from './repository.mjs';

export function cambiarEstadoService(incidenciaId, medidaId, estado) {
  return cambiarEstadoRepository(incidenciaId, medidaId, estado);
}
