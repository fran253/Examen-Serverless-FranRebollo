import { PutItemCommand } from 'dynamodb-toolbox/entity/actions/put';
import { MODELO_INCIDENCIA_MEDIDA } from '../models/incidencia-medida.model.mjs';

export async function anadirMedidaRepository(asignacion) {
  await MODELO_INCIDENCIA_MEDIDA.build(PutItemCommand)
    .item(asignacion)
    .options({ condition: { attr: 'incidenciaId', exists: false } })
    .send();
}
