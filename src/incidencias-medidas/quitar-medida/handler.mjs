import { responderError } from '../../inscripciones/http/peticion.mjs';
import { quitarMedidaService } from './service.mjs';

export async function handler(event) {
  try {
    const incidenciaId = Number(event.pathParameters.incidenciaId);
    const medidaId = Number(event.pathParameters.medidaId);
    await quitarMedidaService(incidenciaId, medidaId);
    return { statusCode: 204 };
  } catch (error) {
    return responderError(error);
  }
}
