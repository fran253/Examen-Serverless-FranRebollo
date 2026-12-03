import { eliminarIncidenciaRepository } from './repository.mjs';

export function eliminarIncidenciaService(id) {
  return eliminarIncidenciaRepository(id);
}
