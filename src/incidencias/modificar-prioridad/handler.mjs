/*curl -i -X PATCH "https://6l5qgvkpb4.execute-api.us-east-1.amazonaws.com/incidencias/1796299764199" \
-H 'Content-Type: application/json' \
-d '{"prioridad":3}' */
import { json, responderError } from '../../inscripciones/http/peticion.mjs';
import { modificarPrioridadService } from './service.mjs';

export async function handler(event) {
  try {
    const id = Number(event.pathParameters.incidenciaId);
    const { prioridad } = JSON.parse(event.body);
    const incidencia = await modificarPrioridadService(id, prioridad);
    return json(200, incidencia);
  } catch (error) {
    if (error.name === 'ConditionalCheckFailedException') {
      return json(404, { message: 'Incidencia no encontrada' });
    }
    return responderError(error);
  }
}
