import { EntityRepository } from 'dynamodb-toolbox/entity/actions/repository';
import { MODELO_INCIDENCIA_MEDIDA } from '../models/incidencia-medida.model.mjs';

export async function listarMedidasRepository(incidenciaId, estado) {
  const opciones = { consistent: true };
  if (estado) opciones.filters = { IncidenciaMedida: { attr: 'estado', eq: estado } };

  const { Items = [] } = await MODELO_INCIDENCIA_MEDIDA.build(EntityRepository).query(
    { partition: incidenciaId },
    opciones
  );
  return Items;
}
