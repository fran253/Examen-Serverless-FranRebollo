import { json, responderError } from '../../inscripciones/http/peticion.mjs';
import { listarIncidenciasService } from './service.mjs';

export async function handler(event) {
  try {
    const medidaId = Number(event.pathParameters.medidaId);
    const prioridadMinima = Number(event.queryStringParameters?.prioridadMinima ?? 0);
    const incidencias = await listarIncidenciasService(medidaId, prioridadMinima);
    return json(200, incidencias);
  } catch (error) {
    return responderError(error);
  }
}
