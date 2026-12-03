import { GetItemCommand } from 'dynamodb-toolbox/entity/actions/get';
import { MODELO_INCIDENCIA } from '../models/incidencia.model.mjs';

export async function buscarIncidenciaRepository(id) {
  const { Item } = await MODELO_INCIDENCIA.build(GetItemCommand)
    .key({ id })
    .options({ consistent: true })
    .send();

  return Item ?? null;
}
