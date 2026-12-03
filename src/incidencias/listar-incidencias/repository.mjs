import { EntityRepository } from 'dynamodb-toolbox/entity/actions/repository';
import { MODELO_INCIDENCIA } from '../models/incidencia.model.mjs';

export async function listarIncidenciasRepository() {
  const { Items = [] } = await MODELO_INCIDENCIA.build(EntityRepository).scan({
    consistent: true,
  });
  return Items;
}
