import { GetItemCommand } from 'dynamodb-toolbox/entity/actions/get';
import { MODELO_PROYECTO } from '../models/proyecto.model.mjs';

export async function buscarProyectoRepository(id) {
  const { Item } = await MODELO_PROYECTO.build(GetItemCommand)
    .key({ id })
    .options({ consistent: true })
    .send();

  return Item ?? null;
}
