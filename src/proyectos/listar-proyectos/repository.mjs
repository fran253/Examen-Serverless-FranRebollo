import { EntityRepository } from 'dynamodb-toolbox/entity/actions/repository';
import { MODELO_PROYECTO } from '../models/proyecto.model.mjs';

export async function listarProyectosRepository(minimo) {
  const { Items = [] } = await MODELO_PROYECTO.build(EntityRepository).scan({
    consistent: true,
    filters: { Proyecto: { attr: 'horasEstimadas', gte: minimo } } // gte = mayor o igual
  });
  return Items;
}
