import { EntityRepository } from 'dynamodb-toolbox/entity/actions/repository';
import { MODELO_PROYECTO } from '../models/proyecto.model.mjs';

export async function crearProyectoRepository(proyecto) {
  await MODELO_PROYECTO.build(EntityRepository).put(proyecto, {
    condition: { attr: 'id', exists: false }
  });
}
