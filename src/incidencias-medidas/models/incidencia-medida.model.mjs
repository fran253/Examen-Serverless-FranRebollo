import { Table } from 'dynamodb-toolbox/table';
import { Entity } from 'dynamodb-toolbox/entity';
import { item } from 'dynamodb-toolbox/schema/item';
import { number } from 'dynamodb-toolbox/schema/number';
import { string } from 'dynamodb-toolbox/schema/string';
import { db } from '../../datos/dynamo.mjs';

export const TABLA_INCIDENCIA_MEDIDA = new Table({
  name: process.env.TABLA_INCIDENCIA_MEDIDA,
  documentClient: db,
  partitionKey: { name: 'INCIDENCIA_ID', type: 'number' }, 
  sortKey: { name: 'MEDIDA_ID', type: 'number' },       
  indexes: {
    PorMedida: { 
      type: 'global',
      partitionKey: { name: 'MEDIDA_ID', type: 'number' },
      sortKey: { name: 'INCIDENCIA_ID', type: 'number' }
    }
  }
});

export const MODELO_INCIDENCIA_MEDIDA = new Entity({
  name: 'IncidenciaMedida',
  table: TABLA_INCIDENCIA_MEDIDA,
  entityAttribute: false,
  timestamps: false,
  schema: item({
    incidenciaId: number().key().savedAs('INCIDENCIA_ID'),
    medidaId: number().key().savedAs('MEDIDA_ID'),
    estado: string().savedAs('ESTADO')
  })
});
