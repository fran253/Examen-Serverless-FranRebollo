import { json, responderError } from '../../inscripciones/http/peticion.mjs';
import { crearMedidaService } from './service.mjs';

export async function handler(event) {
  try {
    const { nombre } = JSON.parse(event.body);
    const { categoria } = JSON.parse(event.body);
    const medida = await crearMedidaService(nombre, categoria);
    return json(201, medida);
  } catch (error) {
    return responderError(error);
  }
}
