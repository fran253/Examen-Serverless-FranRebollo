import { listarIncidenciasRepository } from './repository.mjs';

export async function listarIncidenciasService() {
  const incidencias = await listarIncidenciasRepository();
}
