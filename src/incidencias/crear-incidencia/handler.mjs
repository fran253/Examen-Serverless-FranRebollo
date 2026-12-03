/*curl -fsS -X POST "https://6l5qgvkpb4.execute-api.us-east-1.amazonaws.com/proyectos/1796299629330/incidencias" \
-H 'Content-Type: application/json' \
-d '{"descripcion":"Error en el modulo de inventario","prioridad":1,"ubicacion":"Pantalla de inventario"}'*/

import { json, responderError } from '../../inscripciones/http/peticion.mjs';
import { crearIncidenciaService } from './service.mjs';

export async function handler(event) {
  try {
    const proyectoId = Number(event.pathParameters.proyectoId);
    const { descripcion, prioridad, ubicacion } = JSON.parse(event.body);
    const incidencia = await crearIncidenciaService(proyectoId, descripcion, prioridad, ubicacion);
    return json(201, incidencia);
  } catch (error) {
    return responderError(error);
  }
}
