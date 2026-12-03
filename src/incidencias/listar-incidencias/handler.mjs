/*curl -i "https://6l5qgvkpb4.execute-api.us-east-1.amazonaws.com/proyectos/1796299629330/incidencias" */
import { json, responderError } from '../../inscripciones/http/peticion.mjs';
import { listarIncidenciasService } from './service.mjs';

export async function handler(event) {
  try {
    const minimo = Number(event.queryStringParameters?.minimo ?? 0);
    const incidencias = await listarIncidenciasService(minimo);
    return json(200, incidencias);
  } catch (error) {
    return responderError(error);
  }
}
