import { EntityRepository } from 'dynamodb-toolbox/entity/actions/repository';
import { MODELO_INCIDENCIA_MEDIDA } from '../models/incidencia-medida.model.mjs';

export async function cambiarEstadoRepository(incidenciaId, medidaId, estado) {
  const { Attributes } = await MODELO_INCIDENCIA_MEDIDA.build(EntityRepository).update(
    { incidenciaId, medidaId, estado },
    {
      condition: { attr: 'incidenciaId', exists: true },
      returnValues: 'ALL_NEW'
    }
  );
  return Attributes;
}
