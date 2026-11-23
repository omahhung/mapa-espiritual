import { slugTag } from './tags';

/** Las 24 jurisdicciones de Argentina, escritas como se aceptan en el campo `provincia`. */
export const PROVINCIAS = [
  'Buenos Aires',
  'Catamarca',
  'Chaco',
  'Chubut',
  'Ciudad de Buenos Aires',
  'Córdoba',
  'Corrientes',
  'Entre Ríos',
  'Formosa',
  'Jujuy',
  'La Pampa',
  'La Rioja',
  'Mendoza',
  'Misiones',
  'Neuquén',
  'Río Negro',
  'Salta',
  'San Juan',
  'San Luis',
  'Santa Cruz',
  'Santa Fe',
  'Santiago del Estero',
  'Tierra del Fuego',
  'Tucumán',
] as const;

export type Provincia = (typeof PROVINCIAS)[number];

/** "Entre Ríos" -> "entre-rios" (se usa en la URL: /provincias/entre-rios/) */
export const slugProvincia = (provincia: string) => slugTag(provincia);
