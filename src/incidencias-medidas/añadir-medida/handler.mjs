/*curl -fsS -X POST "https://6l5qgvkpb4.execute-api.us-east-1.amazonaws.com/medidas-correctivas" \
-H 'Content-Type: application/json' \
-d '{"nombre":"Revisar el módulo","categoria":"preventiva"}' */
import { json, responderError } from '../../inscripciones/http/peticion.mjs';
import { anadirMedidaService } from './service.mjs';

export async function handler(event) {
  try {
    const incidenciaId = Number(event.pathParameters.incidenciaId);
    const { medidaId } = JSON.parse(event.body);
    const asignacion = await anadirMedidaService(incidenciaId, medidaId);
    return json(201, asignacion);
  } catch (error) {
    return responderError(error);
  }
}
