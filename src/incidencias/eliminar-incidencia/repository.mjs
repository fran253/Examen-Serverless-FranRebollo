import { EntityRepository } from 'dynamodb-toolbox/entity/actions/repository';
import { MODELO_INCIDENCIA } from '../models/incidencia.model.mjs';

export async function eliminarIncidenciaRepository(id) {
  await MODELO_INCIDENCIA.build(EntityRepository).delete({ id });
}
