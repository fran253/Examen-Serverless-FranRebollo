import { json, responderError } from '../../inscripciones/http/peticion.mjs';
import { listarPorProyectoService } from './service.mjs';

export async function handler(event) {
  try {
    const proyectoId = Number(event.pathParameters.proyectoId);
    const texto = event.queryStringParameters?.prioridad;
    const prioridad = texto ? Number(texto) : undefined;
    const incidencias = await listarPorProyectoService(proyectoId, prioridad);
    return json(200, incidencias);
  } catch (error) {
    return responderError(error);
  }
}
