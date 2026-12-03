/*curl -fsS -X POST "https://6l5qgvkpb4.execute-api.us-east-1.amazonaws.com/proyectos" \
-H 'Content-Type: application/json' \
-d '{"nombre":"Inventario de oficina","horasEstimadas":100,"departamento":"Administracion"}'*/

import { json, responderError } from '../../inscripciones/http/peticion.mjs';
import { crearProyectoService } from './service.mjs';

export async function handler(event) {
  try {
    const { nombre, horasEstimadas, departamento } = JSON.parse(event.body);
    const proyecto = await crearProyectoService(nombre, horasEstimadas, departamento);
    return json(201, proyecto);
  } catch (error) {
    return responderError(error);
  }
}
