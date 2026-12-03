import { EntityRepository } from 'dynamodb-toolbox/entity/actions/repository';
import { MODELO_INCIDENCIA } from '../models/incidencia.model.mjs';

export async function listarPorProyectoRepository(proyectoId, prioridad, ubicacion) {
  const opciones = {};
  if (prioridad) opciones.filters = { Incidencia: { attr: 'prioridad', eq: prioridad } }; // Ej. 8

  const { Items = [] } = await MODELO_INCIDENCIA.build(EntityRepository).query(
    { index: 'PorProyecto', partition: proyectoId },
    opciones
  );
  return Items;
}
