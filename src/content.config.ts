import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { PROVINCIAS } from './lib/provincias';

// Acepta una provincia (`provincia: Córdoba`) o una lista (`provincia: [Córdoba, Mendoza]`).
const provincia = z
  .union([z.enum(PROVINCIAS), z.array(z.enum(PROVINCIAS)).min(1)])
  .transform((valor) => (Array.isArray(valor) ? valor : [valor]));

const grupos = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/grupos' }),
  schema: ({ image }) =>
    z.object({
      nombre: z.string(),
      descripcion: z.string(),
      tradicion: z.string(),
      tags: z.array(z.string()).min(1),
      provincia,
      ciudad: z.string().optional(),
      modalidad: z.enum(['presencial', 'online', 'ambas']),
      web: z.string().url().optional(),
      instagram: z.string().optional(),
      telefono: z.string().optional(),
      imagen: image().optional(),
      imagenAlt: z.string().optional(),
    }),
});

export const collections = { grupos };
