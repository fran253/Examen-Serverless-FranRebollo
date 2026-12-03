import { quitarMedidaRepository } from './repository.mjs';

export function quitarMedidaService(incidenciaId, medidaId) {
  return quitarMedidaRepository(incidenciaId, medidaId);
}
