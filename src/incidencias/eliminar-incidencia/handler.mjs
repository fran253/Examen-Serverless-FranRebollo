import { responderError } from '../../inscripciones/http/peticion.mjs';
import { eliminarIncidenciaService } from './service.mjs';

export async function handler(event) {
  try {
    const id = Number(event.pathParameters.incidenciaId);
    await eliminarIncidenciaService(id);
    return { statusCode: 204 };
  } catch (error) {
    return responderError(error);
  }
}