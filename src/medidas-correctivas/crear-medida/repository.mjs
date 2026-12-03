import { EntityRepository } from 'dynamodb-toolbox/entity/actions/repository';
import { MODELO_MEDIDA } from '../models/medida.model.mjs';

export async function crearMedidaRepository(medida) {
  await MODELO_MEDIDA.build(EntityRepository).put(medida, {
    condition: { attr: 'id', exists: false }
  });
}
