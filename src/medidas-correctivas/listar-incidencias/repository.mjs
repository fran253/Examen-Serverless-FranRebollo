import { EntityRepository } from 'dynamodb-toolbox/entity/actions/repository';
import { MODELO_INCIDENCIA_MEDIDA } from '../../incidencias-medidas/models/incidencia-medida.model.mjs';

export async function listarIncidenciasRepository(medidaId) {
  const { Items = [] } = await MODELO_INCIDENCIA_MEDIDA.build(EntityRepository).query(
    { index: 'PorMedida', partition: medidaId }
  );
  return Items;
}
