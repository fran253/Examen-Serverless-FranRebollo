import { crearMedidaRepository } from './repository.mjs';

export async function crearMedidaService(nombre, categoria) {
  const medida = { id: Date.now(), nombre, categoria };
  await crearMedidaRepository(medida);
  return medida;
}
