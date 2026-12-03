import { Table } from 'dynamodb-toolbox/table';
import { Entity } from 'dynamodb-toolbox/entity';
import { item } from 'dynamodb-toolbox/schema/item';
import { number } from 'dynamodb-toolbox/schema/number';
import { string } from 'dynamodb-toolbox/schema/string';
import { db } from '../../datos/dynamo.mjs';

export const TABLA_INCIDENCIAS = new Table({
  name: process.env.TABLA_INCIDENCIAS,
  documentClient: db,
  partitionKey: { name: 'INCIDENCIA_ID', type: 'number' },
  indexes: {
    PorProyecto: {
      type: 'global',
      partitionKey: { name: 'PROYECTO_ID', type: 'number' },
      sortKey: { name: 'INCIDENCIA_ID', type: 'number' }
    }
  }
});

export const MODELO_INCIDENCIA = new Entity({
  name: 'Incidencia',
  table: TABLA_INCIDENCIAS,
  entityAttribute: false,
  timestamps: false,
  schema: item({
    id: number().key().savedAs('INCIDENCIA_ID'),
    descripcion: string().savedAs('DESCRIPCION'),
    prioridad: number().savedAs('PRIORIDAD'),
    ubicacion: string().savedAs('UBICACION'),
    proyectoId: number().savedAs('PROYECTO_ID') 
  })
});
