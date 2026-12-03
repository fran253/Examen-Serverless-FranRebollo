import { buscarMedidaRepository } from '../../medidas-correctivas/buscar-medida/repository.mjs';
import { listarMedidasRepository } from './repository.mjs';

export async function listarMedidasService(incidenciaId, estado) {
  const filas = await listarMedidasRepository(incidenciaId, estado);

  const resultado = [];
  for (const fila of filas) {
    const medida = await buscarMedidaRepository(fila.medidaId);
    resultado.push({ id: medida.id, nombre: medida.nombre, estado: fila.estado });
  }
  return resultado;
}
