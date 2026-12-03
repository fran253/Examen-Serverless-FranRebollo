import { json, responderError } from '../../inscripciones/http/peticion.mjs';
import { cambiarEstadoService } from './service.mjs';

export async function handler(event) {
  try {
    const incidenciaId = Number(event.pathParameters.incidenciaId);
    const medidaId = Number(event.pathParameters.medidaId);
    const { estado } = JSON.parse(event.body);
    const asignacion = await cambiarEstadoService(incidenciaId, medidaId, estado);
    return json(200, asignacion);
  } catch (error) {
    if (error.name === 'ConditionalCheckFailedException') {
      return json(404, { message: 'La incidencia no tiene esa medida' });
    }
    return responderError(error);
  }
}
