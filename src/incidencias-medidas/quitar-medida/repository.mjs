import { EntityRepository } from 'dynamodb-toolbox/entity/actions/repository';
import { MODELO_INCIDENCIA_MEDIDA } from '../models/incidencia-medida.model.mjs';

export async function quitarMedidaRepository(incidenciaId, medidaId) {
  await MODELO_INCIDENCIA_MEDIDA.build(EntityRepository).delete({ incidenciaId, medidaId });
}
