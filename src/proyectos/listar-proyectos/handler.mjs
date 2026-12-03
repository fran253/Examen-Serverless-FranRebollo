/*curl -i "https://6l5qgvkpb4.execute-api.us-east-1.amazonaws.com/proyectos" */
import { json, responderError } from '../../inscripciones/http/peticion.mjs';
import { listarProyectosService } from './service.mjs';

export async function handler(event) {
  try {
    const minimo = Number(event.queryStringParameters?.minimo ?? 0);
    const proyectos = await listarProyectosService(minimo);
    return json(200, proyectos);
  } catch (error) {
    return responderError(error);
  }
}
