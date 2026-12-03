import { Table } from 'dynamodb-toolbox/table';
import { Entity } from 'dynamodb-toolbox/entity';
import { item } from 'dynamodb-toolbox/schema/item';
import { number } from 'dynamodb-toolbox/schema/number';
import { string } from 'dynamodb-toolbox/schema/string';
import { db } from '../../datos/dynamo.mjs';

export const TABLA_PROYECTOS = new Table({
  name: process.env.TABLA_PROYECTOS,
  documentClient: db,
  partitionKey: { name: 'PROYECTO_ID', type: 'number' }
});

export const MODELO_PROYECTO = new Entity({
  name: 'Proyecto',
  table: TABLA_PROYECTOS,
  entityAttribute: false,
  timestamps: false,
  schema: item({
    id: number().key().savedAs('PROYECTO_ID'),
    nombre: string().savedAs('NOMBRE'),
    horasEstimadas: number().savedAs('HORAS_ESTIMADAS'),
    departamento: string().savedAs('DEPARTAMENTO')
  })
});
