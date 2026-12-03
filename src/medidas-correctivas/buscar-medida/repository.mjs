import { GetItemCommand } from 'dynamodb-toolbox/entity/actions/get';
import { MODELO_MEDIDA } from '../models/medida.model.mjs';

export async function buscarMedidaRepository(id) {
  const { Item } = await MODELO_MEDIDA.build(GetItemCommand)
    .key({ id })
    .options({ consistent: true })
    .send();

  return Item ?? null;
}
