import { Table } from 'dynamodb-toolbox/table';
import { Entity } from 'dynamodb-toolbox/entity';
import { item } from 'dynamodb-toolbox/schema/item';
import { number } from 'dynamodb-toolbox/schema/number';
import { string } from 'dynamodb-toolbox/schema/string';
import { db } from '../../datos/dynamo.mjs';

export const TABLA_MEDIDAS = new Table({
  name: process.env.TABLA_MEDIDAS,
  documentClient: db,
  partitionKey: { name: 'MEDIDA_ID', type: 'number' }
});

export const MODELO_MEDIDA = new Entity({
  name: 'Medida',
  table: TABLA_MEDIDAS,
  entityAttribute: false,
  timestamps: false,
  schema: item({
    id: number().key().savedAs('MEDIDA_ID'),
    nombre: string().savedAs('NOMBRE'),
    categoria: string().savedAs('CATEGORIA')
  })
});
