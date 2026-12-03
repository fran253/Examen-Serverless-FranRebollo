/*curl -i "https://6l5qgvkpb4.execute-api.us-east-1.amazonaws.com/proyectos/1796299629330/medidas-correctivas" */
import { json, responderError } from '../../inscripciones/http/peticion.mjs';
import { listarMedidasService } from './service.mjs';

export async function handler(event) {
  try {
    const incidenciaId = Number(event.pathParameters.incidenciaId);
    const estado = event.queryStringParameters?.estado;
    const medidas = await listarMedidasService(incidenciaId, estado);
    return json(200, medidas);
  } catch (error) {
    return responderError(error);
  }
}
